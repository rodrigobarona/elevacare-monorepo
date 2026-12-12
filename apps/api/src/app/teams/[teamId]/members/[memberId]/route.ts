import { z } from "zod"
import {
  ChangeTeamMemberRoleRequestSchema,
  ChangeTeamMemberRoleResponseSchema,
  RemoveTeamMemberResponseSchema,
} from "@eleva/api-client"
import { changeTeamMemberRole, removeTeamMember } from "@eleva/auth"
import { enqueueSeatSync, markSeatSyncPending } from "@eleva/billing/server"
import { clearActiveWorkspace } from "@eleva/auth/server/auth"
import { logError } from "@eleva/observability"
import { corsHeaders } from "@/lib/cors"
import { rejectUnexpectedBody } from "@/lib/empty-body"
import type { RoutePolicy } from "@/lib/route-policy"
import { secureJson } from "@/lib/security-headers"
import { requireTeamCaller, teamErrorResponse } from "@/lib/teams-http"

export const ROUTE_POLICY = {
  auth: "session",
  rateLimit: true,
  botId: false,
} as const satisfies RoutePolicy

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

const METHODS = "PATCH, DELETE, OPTIONS"

type Context = { params: Promise<{ teamId: string; memberId: string }> }

/**
 * PATCH /teams/{teamId}/members/{memberId} — make someone an admin or an
 * expert (`member`). Refused for the owner and for the caller's own role.
 * Audited as membership.role_changed.
 */
export async function PATCH(request: Request, context: Context) {
  const headers = corsHeaders(request, METHODS)
  const params = await context.params
  const caller = await requireTeamCaller(request, headers, params.teamId, {
    mutation: true,
    capability: "members:manage",
  })
  if (caller instanceof Response) return caller
  const memberId = z.string().uuid().safeParse(params.memberId)
  const body = ChangeTeamMemberRoleRequestSchema.safeParse(
    await request.json().catch(() => null)
  )
  if (!memberId.success || !body.success) {
    return secureJson(
      {
        error: "validation",
        issues: [
          ...(memberId.success ? [] : memberId.error.issues),
          ...(body.success ? [] : body.error.issues),
        ],
      },
      { status: 422, headers }
    )
  }
  try {
    const result = await changeTeamMemberRole({
      orgId: caller.orgId,
      actorUserId: caller.userId,
      memberId: memberId.data,
      role: body.data.role,
    })
    return secureJson(ChangeTeamMemberRoleResponseSchema.parse(result), {
      status: 200,
      headers,
    })
  } catch (err) {
    return teamErrorResponse(err, headers, "change member role")
  }
}

/**
 * DELETE /teams/{teamId}/members/{memberId} — remove someone from the
 * clinic. Refused for the owner, for the caller, and while the member has
 * sessions still to happen. Audited as membership.removed.
 */
export async function DELETE(request: Request, context: Context) {
  const headers = corsHeaders(request, METHODS)
  const params = await context.params
  const caller = await requireTeamCaller(request, headers, params.teamId, {
    mutation: true,
    capability: "members:manage",
  })
  if (caller instanceof Response) return caller
  const unexpected = await rejectUnexpectedBody(request, headers)
  if (unexpected) return unexpected
  const memberId = z.string().uuid().safeParse(params.memberId)
  if (!memberId.success) {
    return secureJson(
      { error: "validation", issues: memberId.error.issues },
      { status: 422, headers }
    )
  }
  let removed
  try {
    removed = await removeTeamMember({
      orgId: caller.orgId,
      actorUserId: caller.userId,
      memberId: memberId.data,
      // The seat count changed: keep a durable request to sync Stripe.
      afterRemove: async (tx) => {
        await markSeatSyncPending(caller.orgId, tx)
      },
    })
  } catch (err) {
    return teamErrorResponse(err, headers, "remove member")
  }
  try {
    await enqueueSeatSync(caller.orgId, caller.userId)
  } catch (err) {
    logError("[teams] seat sync pending after removal", err)
  }
  // Their sessions that had the clinic open move to their own Space: the
  // clinic would refuse them now. A failure here refuses nothing more, as
  // each request checks membership again.
  try {
    await clearActiveWorkspace({ userId: removed.userId, orgId: caller.orgId })
  } catch (err) {
    logError("[teams] active workspace not cleared after removal", err)
  }
  return secureJson(RemoveTeamMemberResponseSchema.parse(removed), {
    status: 200,
    headers,
  })
}

export async function OPTIONS(request: Request) {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(request, METHODS),
  })
}
