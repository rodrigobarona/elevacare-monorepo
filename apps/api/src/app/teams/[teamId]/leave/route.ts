import { RemoveTeamMemberResponseSchema } from "@eleva/api-client"
import { leaveTeam } from "@eleva/auth"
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

const METHODS = "POST, OPTIONS"

type Context = { params: Promise<{ teamId: string }> }

/**
 * POST /teams/{teamId}/leave — the caller leaves the clinic, whatever their
 * role. Refused for the owner and while the caller has sessions still to
 * happen there. Audited as membership.removed (left: true).
 */
export async function POST(request: Request, context: Context) {
  const headers = corsHeaders(request, METHODS)
  const caller = await requireTeamCaller(
    request,
    headers,
    (await context.params).teamId,
    { mutation: true, capability: "membership" }
  )
  if (caller instanceof Response) return caller
  const unexpected = await rejectUnexpectedBody(request, headers)
  if (unexpected) return unexpected
  let left
  try {
    left = await leaveTeam({
      orgId: caller.orgId,
      userId: caller.userId,
      // The seat count changed: keep a durable request to sync Stripe.
      afterRemove: async (tx) => {
        await markSeatSyncPending(caller.orgId, tx)
      },
    })
  } catch (err) {
    return teamErrorResponse(err, headers, "leave team")
  }
  try {
    await enqueueSeatSync(caller.orgId, caller.userId)
  } catch (err) {
    logError("[teams] seat sync pending after leaving", err)
  }
  // Their sessions that had the clinic open move to their own Space: the
  // clinic would refuse them now. A failure here refuses nothing more, as
  // each request checks membership again.
  try {
    await clearActiveWorkspace({ userId: caller.userId, orgId: caller.orgId })
  } catch (err) {
    logError("[teams] active workspace not cleared after leaving", err)
  }
  return secureJson(RemoveTeamMemberResponseSchema.parse(left), {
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
