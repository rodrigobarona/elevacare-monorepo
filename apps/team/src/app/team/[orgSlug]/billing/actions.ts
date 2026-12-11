"use server"

import { revalidatePath } from "next/cache"
import {
  ApiClientError,
  ChangeTeamPlanRequestSchema,
  TeamBillingCheckoutRequestSchema,
  TeamBillingErrorSchema,
} from "@eleva/api-client"
import { resolveTeamWorkspaceBase } from "@eleva/auth/org-routing"
import {
  getWorkspaceApiClient,
  requireWorkspaceSession,
} from "@eleva/dashboard/workspace-api"

const CAPABILITY = "billing:manage_org"

/** The refusal the API sent, when it sent one this page knows. */
function refusal(err: unknown) {
  if (!(err instanceof ApiClientError)) return null
  const parsed = TeamBillingErrorSchema.safeParse(err.body)
  return parsed.success ? parsed.data : null
}

export type CheckoutResult =
  | { ok: true; clientSecret: string }
  | { ok: false; error: "has-plan" | "payment-pending" | "failed" }

/** Embedded Checkout for the clinic's first plan. */
export async function startCheckout(tier: string): Promise<CheckoutResult> {
  const parsed = TeamBillingCheckoutRequestSchema.safeParse({ tier })
  if (!parsed.success) return { ok: false, error: "failed" }
  try {
    const session = await requireWorkspaceSession(CAPABILITY)
    const api = await getWorkspaceApiClient()
    const result = await api.teams.startBillingCheckout(
      session.orgId,
      parsed.data
    )
    return { ok: true, clientSecret: result.clientSecret }
  } catch (err) {
    const code = refusal(err)?.code
    if (code === "SUBSCRIPTION_EXISTS") return { ok: false, error: "has-plan" }
    if (code === "PAYMENT_PENDING") {
      return { ok: false, error: "payment-pending" }
    }
    console.error("[team] startCheckout failed", err)
    return { ok: false, error: "failed" }
  }
}

export type ChangePlanResult =
  | { ok: true }
  | {
      ok: false
      error: "too-small" | "unchanged" | "no-plan" | "failed"
      seatsInUse?: number
      included?: number
    }

const PLAN_ERRORS = {
  PLAN_TOO_SMALL: "too-small",
  PLAN_UNCHANGED: "unchanged",
  NO_SUBSCRIPTION: "no-plan",
} as const

/** Move the clinic to the other plan. */
export async function changePlan(tier: string): Promise<ChangePlanResult> {
  const parsed = ChangeTeamPlanRequestSchema.safeParse({ tier })
  if (!parsed.success) return { ok: false, error: "failed" }
  try {
    const session = await requireWorkspaceSession(CAPABILITY)
    const api = await getWorkspaceApiClient()
    await api.teams.changePlan(session.orgId, parsed.data)
    if (session.orgSlug) {
      revalidatePath(`${resolveTeamWorkspaceBase(session.orgSlug)}/billing`)
    }
    return { ok: true }
  } catch (err) {
    const refused = refusal(err)
    const known =
      refused && refused.code in PLAN_ERRORS
        ? PLAN_ERRORS[refused.code as keyof typeof PLAN_ERRORS]
        : null
    if (known) {
      return {
        ok: false,
        error: known,
        seatsInUse: refused?.seatsInUse,
        included: refused?.included,
      }
    }
    console.error("[team] changePlan failed", err)
    return { ok: false, error: "failed" }
  }
}

export type PortalResult = { ok: true; url: string } | { ok: false }

/** A Stripe portal link for the card and billing details. */
export async function openPortal(): Promise<PortalResult> {
  try {
    const session = await requireWorkspaceSession(CAPABILITY)
    const api = await getWorkspaceApiClient()
    const { url } = await api.teams.openBillingPortal(session.orgId)
    return { ok: true, url }
  } catch (err) {
    console.error("[team] openPortal failed", err)
    return { ok: false }
  }
}
