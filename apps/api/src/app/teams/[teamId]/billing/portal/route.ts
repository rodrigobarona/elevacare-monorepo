import { TeamBillingPortalResponseSchema } from "@eleva/api-client"
import { openClinicBillingPortal } from "@eleva/billing/server"
import { corsHeaders } from "@/lib/cors"
import { rejectUnexpectedBody } from "@/lib/empty-body"
import type { RoutePolicy } from "@/lib/route-policy"
import { secureJson } from "@/lib/security-headers"
import {
  requireTeamCaller,
  teamBillingErrorResponse,
  teamBillingUrl,
} from "@/lib/teams-http"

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
 * POST /teams/{teamId}/billing/portal — a Stripe portal link for the card,
 * the billing details and cancelling, back to the clinic's Billing page.
 * Audited as billing_portal.session_minted.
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
  const unexpected = await rejectUnexpectedBody(request, headers)
  if (unexpected) return unexpected
  const returnUrl = teamBillingUrl(caller)
  if (!returnUrl) {
    return secureJson({ error: "internal" }, { status: 500, headers })
  }
  try {
    const portal = await openClinicBillingPortal({
      orgId: caller.orgId,
      actorUserId: caller.userId,
      returnUrl,
      configurationId: process.env.STRIPE_BILLING_PORTAL_CONFIGURATION_ID,
    })
    return secureJson(TeamBillingPortalResponseSchema.parse(portal), {
      headers,
    })
  } catch (err) {
    return teamBillingErrorResponse(err, headers, "portal")
  }
}

export async function OPTIONS(request: Request) {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(request, METHODS),
  })
}
