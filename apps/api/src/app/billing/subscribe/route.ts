import { z } from "zod"
import {
  BillingSubscribeRequestSchema,
  type BillingSubscribeRequest,
} from "@eleva/api-client"
import { refreshSessionEntitlements } from "@eleva/auth/server"
import {
  PlanTooSmallError,
  createOrgSubscription,
  swapSubscriptionTier,
  stripe,
} from "@eleva/billing/server"
import { secureJson } from "../../../lib/security-headers"
import { corsHeaders } from "../../../lib/cors"
import { apiAuthFailure, requirePrivilegedApiAuth } from "../../../lib/auth"
import {
  applyRateLimit,
  RATE_LIMITS,
  rateLimitKey,
} from "../../../lib/rate-limit"
import { checkBot } from "../../../lib/bot-protection"
import type { RoutePolicy } from "@/lib/route-policy"

export const ROUTE_POLICY = {
  auth: "session",
  rateLimit: true,
  botId: true,
} as const satisfies RoutePolicy

/**
 * POST /billing/subscribe
 *
 * Creates or upgrades a subscription for the authenticated user's
 * current organization. The org must already have a Stripe Customer
 * (set during provisioning via provisionOrgBilling).
 *
 * Auth model: session-based (cookie) or Bearer token.
 * The user must hold `billing:manage_org` or `subscriptions:manage_org` capability.
 *
 * Request body:
 *   { tier: "clinic_starter" | "clinic_growth" | "expert_top" }
 *   For a clinic plan Eleva counts the seats (members with a published
 *   service); the request never names a quantity.
 *
 * Response:
 *   { subscriptionId, status, clientSecret? }
 *
 * If the subscription requires payment, a `clientSecret` is returned
 * for the Payment Element to confirm on the client.
 */

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function OPTIONS(request: Request) {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(request, "POST, OPTIONS"),
  })
}

export async function POST(request: Request) {
  const headers = corsHeaders(request, "POST, OPTIONS")

  let session
  try {
    session = await requirePrivilegedApiAuth(request)
  } catch (err) {
    const failure = apiAuthFailure(err, headers)
    if (failure) return failure
    throw err
  }

  const canManageBilling =
    session.capabilities.includes("billing:manage_org") ||
    session.capabilities.includes("subscriptions:manage_org")

  if (!canManageBilling) {
    return secureJson(
      { error: "forbidden", code: "missing-capability" },
      { status: 403, headers }
    )
  }

  const isBearer = request.headers.get("authorization")?.startsWith("Bearer ")
  if (!isBearer) {
    const botVerdict = await checkBot({ checkLevel: "deepAnalysis" })
    if (botVerdict?.isBot) {
      return secureJson({ error: "blocked" }, { status: 403, headers })
    }
  }

  const rateLimited = await applyRateLimit(
    rateLimitKey(request, session.user.id),
    RATE_LIMITS.authenticated
  )
  if (rateLimited) return rateLimited

  let body: BillingSubscribeRequest
  try {
    const raw = await request.json()
    body = BillingSubscribeRequestSchema.parse(raw)
  } catch (err) {
    if (err instanceof z.ZodError) {
      return secureJson(
        { error: "validation", issues: err.issues },
        { status: 422, headers }
      )
    }
    return secureJson(
      { error: "validation", issues: [{ message: "invalid-json" }] },
      { status: 422, headers }
    )
  }

  const { tier } = body

  try {
    const s = stripe()
    const customers = await s.customers.search({
      query: `metadata["eleva_org_id"]:"${session.orgId}"`,
    })

    const customer = customers.data[0]
    if (!customer) {
      return secureJson(
        {
          error: "no_stripe_customer",
          message:
            "Organization does not have a Stripe customer. Contact support.",
        },
        { status: 409, headers }
      )
    }

    // Auto-paginate the customer's subscription history and short-circuit
    // on the first live status. A single page (limit 10) could miss an
    // active subscription buried behind canceled / past_due history when
    // the customer has churned and resubscribed multiple times.
    const liveStatuses = new Set<string>(["active", "trialing", "incomplete"])
    const subsIterable = s.subscriptions.list({
      customer: customer.id,
      status: "all",
      limit: 100,
    })
    type StripeSubscription =
      typeof subsIterable extends AsyncIterable<infer T> ? T : never
    let existingSub: StripeSubscription | null = null
    for await (const sub of subsIterable) {
      if (liveStatuses.has(sub.status)) {
        existingSub = sub
        break
      }
    }

    if (existingSub) {
      const updated = await swapSubscriptionTier({
        subscriptionId: existingSub.id,
        newTier: tier,
        orgId: session.orgId,
      })

      if (!updated) {
        return secureJson(
          {
            error: "tier_not_found",
            message: `Product for tier '${tier}' not found in Stripe.`,
          },
          { status: 404, headers }
        )
      }

      const clientSecret = await extractClientSecret(s, updated.latest_invoice)

      // Kept for call-site compatibility. Better Auth sessions do not
      // cache entitlement claims the way the previous JWT did.
      // Non-blocking: if refresh fails the user sees stale entitlements
      // until natural rotation, which is recoverable.
      void refreshSessionEntitlements().catch((err) => {
        console.warn(
          `[billing/subscribe] Session refresh failed after swap for org ${session.orgId}: ${err instanceof Error ? err.message : String(err)}`
        )
      })

      return secureJson(
        {
          subscriptionId: updated.id,
          status: updated.status,
          clientSecret,
        },
        { headers }
      )
    }

    const subscription = await createOrgSubscription({
      customerId: customer.id,
      tier,
      orgId: session.orgId,
    })

    if (!subscription) {
      return secureJson(
        {
          error: "tier_not_found",
          message: `Product for tier '${tier}' not found in Stripe.`,
        },
        { status: 404, headers }
      )
    }

    const clientSecret = await extractClientSecret(
      s,
      subscription.latest_invoice
    )

    void refreshSessionEntitlements().catch((err) => {
      console.warn(
        `[billing/subscribe] Session refresh failed after create for org ${session.orgId}: ${err instanceof Error ? err.message : String(err)}`
      )
    })

    return secureJson(
      {
        subscriptionId: subscription.id,
        status: subscription.status,
        clientSecret,
      },
      { headers }
    )
  } catch (err) {
    if (err instanceof PlanTooSmallError) {
      return secureJson(
        {
          error: "plan_too_small",
          code: "PLAN_TOO_SMALL",
          seatsInUse: err.seatsInUse,
          included: err.included,
        },
        { status: 409, headers }
      )
    }
    const message = err instanceof Error ? err.message : String(err)
    return secureJson(
      { error: "stripe_error", message },
      { status: 502, headers }
    )
  }
}

/**
 * Extracts the PaymentIntent client_secret from a subscription's latest invoice.
 * Returns null if the invoice is free (no payment required) or already paid.
 */
async function extractClientSecret(
  s: ReturnType<typeof stripe>,
  latestInvoice: unknown
): Promise<string | null> {
  if (!latestInvoice) return null

  const invoiceId =
    typeof latestInvoice === "string"
      ? latestInvoice
      : (latestInvoice as { id?: string }).id

  if (!invoiceId) return null

  const invoice = await s.invoices.retrieve(invoiceId, {
    expand: ["payment_intent"],
  })

  const raw = invoice as unknown as Record<string, unknown>
  const pi = raw.payment_intent
  if (!pi || typeof pi === "string") return null
  return (pi as { client_secret?: string | null }).client_secret ?? null
}
