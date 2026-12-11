import {
  ChangeTeamPlanRequestSchema,
  ChangeTeamPlanResponseSchema,
} from "@eleva/api-client"
import { changeClinicPlan } from "@eleva/billing/server"
import { corsHeaders } from "@/lib/cors"
import type { RoutePolicy } from "@/lib/route-policy"
import { secureJson } from "@/lib/security-headers"
import { requireTeamCaller, teamBillingErrorResponse } from "@/lib/teams-http"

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
 * POST /teams/{teamId}/billing/plan — move the clinic's current plan.
 * Stripe prorates the difference by the day onto the next invoice.
 * Audited as billing_subscription.updated.
 */
export async function POST(request: Request, context: Context) {
  const headers = corsHeaders(request, METHODS)
  const caller = await requireTeamCaller(
    request,
    headers,
    (await context.params).teamId,
    { capability: "billing:manage_org", mutation: true }
  )
  if (caller instanceof Response) return caller
  const parsed = ChangeTeamPlanRequestSchema.safeParse(
    await request.json().catch(() => null)
  )
  if (!parsed.success) {
    return secureJson(
      { error: "validation", issues: parsed.error.issues },
      { status: 422, headers }
    )
  }
  try {
    const result = await changeClinicPlan({
      orgId: caller.orgId,
      actorUserId: caller.userId,
      tier: parsed.data.tier,
    })
    return secureJson(ChangeTeamPlanResponseSchema.parse(result), { headers })
  } catch (err) {
    return teamBillingErrorResponse(err, headers, "change plan")
  }
}

export async function OPTIONS(request: Request) {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(request, METHODS),
  })
}
