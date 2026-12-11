import {
  TeamBillingCheckoutRequestSchema,
  TeamBillingCheckoutResponseSchema,
} from "@eleva/api-client"
import { startClinicCheckout } from "@eleva/billing/server"
import { corsHeaders } from "@/lib/cors"
import type { RoutePolicy } from "@/lib/route-policy"
import { secureJson } from "@/lib/security-headers"
import {
  requireTeamCaller,
  teamBillingErrorResponse,
  teamBillingUrl,
} from "@/lib/teams-http"

// No BotID: an authenticated clinic-admin route that agents call with a
// bearer key (AGENTS.md: BotID is for public, unauthenticated POSTs).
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
 * POST /teams/{teamId}/billing/checkout — an Embedded Checkout session for
 * the clinic's first plan. Stripe returns to the clinic's Billing page,
 * an address the server builds (the caller never names one). Audited as
 * billing_checkout.session_created.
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
  const parsed = TeamBillingCheckoutRequestSchema.safeParse(
    await request.json().catch(() => null)
  )
  if (!parsed.success) {
    return secureJson(
      { error: "validation", issues: parsed.error.issues },
      { status: 422, headers }
    )
  }
  const billingUrl = teamBillingUrl(caller)
  if (!billingUrl) {
    return secureJson({ error: "internal" }, { status: 500, headers })
  }
  try {
    const session = await startClinicCheckout({
      orgId: caller.orgId,
      actorUserId: caller.userId,
      tier: parsed.data.tier,
      // Literal braces: Stripe fills the session id in.
      returnUrl: `${billingUrl}?checkout_session_id={CHECKOUT_SESSION_ID}`,
    })
    return secureJson(
      TeamBillingCheckoutResponseSchema.parse({
        sessionId: session.id,
        clientSecret: session.clientSecret,
      }),
      { headers }
    )
  } catch (err) {
    return teamBillingErrorResponse(err, headers, "checkout")
  }
}

export async function OPTIONS(request: Request) {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(request, METHODS),
  })
}
