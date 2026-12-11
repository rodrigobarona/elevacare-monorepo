import {
  BillingCheckoutRequestSchema,
  type BillingCheckoutResponse,
} from "@eleva/api-client"
import {
  CLINIC_PLAN_TIERS,
  createSubscriptionCheckoutSession,
  getBillingCustomerForOrg,
} from "@eleva/billing/server"
import { appBaseUrl } from "@/lib/app-base-url"
import { corsHeaders } from "@/lib/cors"
import { apiAuthFailure, requirePrivilegedApiAuth } from "@/lib/auth"
import { applyRateLimit, rateLimitKey, RATE_LIMITS } from "@/lib/rate-limit"
import { secureJson } from "@/lib/security-headers"
import { checkBot } from "@/lib/bot-protection"
import type { RoutePolicy } from "@/lib/route-policy"

export const ROUTE_POLICY = {
  auth: "session",
  rateLimit: true,
  botId: true,
} as const satisfies RoutePolicy

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function POST(request: Request): Promise<Response> {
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

  const parsed = BillingCheckoutRequestSchema.safeParse(
    await request.json().catch(() => ({}))
  )
  if (!parsed.success) {
    return secureJson(
      { error: "validation", issues: parsed.error.issues },
      { status: 422, headers }
    )
  }

  // A clinic plan is bought only through POST /teams/{teamId}/billing/checkout,
  // which keeps one payable attempt per clinic and checks the seats.
  if ((CLINIC_PLAN_TIERS as readonly string[]).includes(parsed.data.tier)) {
    return secureJson(
      {
        error: "use_team_billing",
        message:
          "Clinic plans are bought with POST /teams/{teamId}/billing/checkout.",
      },
      { status: 409, headers }
    )
  }

  const customer = await getBillingCustomerForOrg(session.orgId)
  if (!customer) {
    return secureJson(
      {
        error: "no_stripe_customer",
        message: "Organization does not have a Stripe customer.",
      },
      { status: 409, headers }
    )
  }

  try {
    const result = await createSubscriptionCheckoutSession({
      customerId: customer.stripeCustomerId,
      orgId: session.orgId,
      actorUserId: session.user.id,
      tier: parsed.data.tier,
      returnUrl:
        parsed.data.returnUrl ??
        `${appBaseUrl()}/account/billing/return?checkout_session_id={CHECKOUT_SESSION_ID}`,
    })

    return secureJson(
      {
        sessionId: result.id,
        clientSecret: result.clientSecret,
      } satisfies BillingCheckoutResponse,
      { headers }
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return secureJson(
      { error: "stripe_error", message },
      { status: 502, headers }
    )
  }
}

export async function OPTIONS(request: Request) {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(request, "POST, OPTIONS"),
  })
}
