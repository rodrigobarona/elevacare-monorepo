"use server"

import { headers } from "next/headers"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import {
  ApiClientError,
  createApiClient,
  TeamMemberErrorSchema,
} from "@eleva/api-client"
import {
  buildApiSessionHeaders,
  getUserOrganizations,
} from "@eleva/auth/server"
import { secureApiBaseUrl } from "@eleva/config/api-url"

export type LeaveError =
  | "owner"
  | "upcoming-sessions"
  | "pending-bookings"
  | "failed"

export type LeaveResult =
  | { ok: true }
  | { ok: false; error: LeaveError; upcomingSessions?: number }

const OrgIdSchema = z.string().uuid()

/**
 * Leave a clinic. The API acts for that clinic (named by its slug), so the
 * person may leave one that is not the workspace they have open. When it
 * was the open one, their Space becomes the open workspace instead.
 */
export async function leaveWorkspace(orgId: string): Promise<LeaveResult> {
  const id = OrgIdSchema.safeParse(orgId)
  if (!id.success) return { ok: false, error: "failed" }
  const organizations = await getUserOrganizations()
  const clinic = organizations?.find(
    (org) => org.orgId === id.data && org.orgType === "team"
  )
  if (!clinic) return { ok: false, error: "failed" }
  if (clinic.isOwner) return { ok: false, error: "owner" }

  const incoming = await headers()
  const api = createApiClient({
    baseUrl: secureApiBaseUrl(),
    headers: buildApiSessionHeaders(incoming, { orgSlug: clinic.orgSlug }),
  })
  try {
    await api.teams.leave(clinic.orgId)
  } catch (err) {
    const refused =
      err instanceof ApiClientError
        ? TeamMemberErrorSchema.safeParse(err.body)
        : null
    const code = refused?.success ? refused.data.code : null
    if (code === "OWNER_CANNOT_LEAVE") return { ok: false, error: "owner" }
    if (code === "MEMBER_HAS_UPCOMING_SESSIONS" && refused?.success) {
      const upcomingSessions = refused.data.upcomingSessions ?? 0
      // Only a slot being paid for is in the way: it clears in minutes.
      return upcomingSessions > 0
        ? { ok: false, error: "upcoming-sessions", upcomingSessions }
        : { ok: false, error: "pending-bookings" }
    }
    console.error("[account/workspaces] leave failed", err)
    return { ok: false, error: "failed" }
  }

  if (clinic.isCurrent) {
    const space = organizations?.find((org) => org.orgType === "personal")
    if (space) {
      try {
        const own = createApiClient({
          baseUrl: secureApiBaseUrl(),
          headers: buildApiSessionHeaders(incoming),
        })
        await own.organizations.setActive({ organizationId: space.orgId })
      } catch (err) {
        // They left; the next workspace they open becomes the active one.
        console.error("[account/workspaces] could not open the Space", err)
      }
    }
  }
  revalidatePath("/account/organizations")
  return { ok: true }
}
