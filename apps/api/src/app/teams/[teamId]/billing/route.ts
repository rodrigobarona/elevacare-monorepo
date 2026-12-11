import { TeamBillingSchema } from "@eleva/api-client"
import { getClinicBilling } from "@eleva/billing/server"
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

const METHODS = "GET, OPTIONS"

type Context = { params: Promise<{ teamId: string }> }

/**
 * GET /teams/{teamId}/billing — the clinic's plan, the seats it uses, the
 * plans it can choose and its last invoices. Needs billing:manage_org.
 */
export async function GET(request: Request, context: Context) {
  const headers = corsHeaders(request, METHODS)
  const caller = await requireTeamCaller(
    request,
    headers,
    (await context.params).teamId,
    { capability: "billing:manage_org" }
  )
  if (caller instanceof Response) return caller
  try {
    const billing = await getClinicBilling(caller.orgId)
    return secureJson(
      TeamBillingSchema.parse({
        subscription: billing.subscription && {
          ...billing.subscription,
          currentPeriodEnd:
            billing.subscription.currentPeriodEnd?.toISOString() ?? null,
        },
        seats: billing.seats,
        plans: billing.plans,
        invoices: billing.invoices.map((invoice) => ({
          ...invoice,
          createdAt: invoice.createdAt.toISOString(),
        })),
      }),
      { headers }
    )
  } catch (err) {
    return teamBillingErrorResponse(err, headers, "get")
  }
}

export async function OPTIONS(request: Request) {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(request, METHODS),
  })
}
