import { beforeEach, describe, expect, it, vi } from "vitest"

const mocks = vi.hoisted(() => {
  class ClinicBillingError extends Error {
    constructor(readonly code: string) {
      super(code)
    }
  }
  class PlanTooSmallError extends Error {
    constructor(
      readonly seatsInUse: number,
      readonly included: number,
      readonly plan: string
    ) {
      super("PLAN_TOO_SMALL")
    }
  }
  return {
    ClinicBillingError,
    PlanTooSmallError,
    readAuth: vi.fn(),
    writeAuth: vi.fn(),
    getClinicBilling: vi.fn(),
    startClinicCheckout: vi.fn(),
    changeClinicPlan: vi.fn(),
    openClinicBillingPortal: vi.fn(),
  }
})

vi.mock("@eleva/auth", () => ({
  TeamMemberError: class extends Error {},
  ClinicError: class extends Error {},
}))

vi.mock("@eleva/billing/server", () => ({
  ClinicBillingError: mocks.ClinicBillingError,
  PlanTooSmallError: mocks.PlanTooSmallError,
  getClinicBilling: (...args: unknown[]) => mocks.getClinicBilling(...args),
  startClinicCheckout: (...args: unknown[]) =>
    mocks.startClinicCheckout(...args),
  changeClinicPlan: (...args: unknown[]) => mocks.changeClinicPlan(...args),
  openClinicBillingPortal: (...args: unknown[]) =>
    mocks.openClinicBillingPortal(...args),
}))

vi.mock("@eleva/config/env", () => ({
  resolveGatewayUrl: () => "https://dev.eleva.care/",
}))

vi.mock("@eleva/observability", () => ({
  describeError: (err: unknown) => String(err),
}))

vi.mock("@/lib/auth", () => ({
  requireApiCapability: (...args: unknown[]) => mocks.readAuth(...args),
  requireRevocableApiCapability: (...args: unknown[]) =>
    mocks.writeAuth(...args),
  requireApiAuth: vi.fn(),
  requirePrivilegedApiAuth: vi.fn(),
  apiAuthFailure: (err: Error) =>
    err.message === "forbidden"
      ? Response.json({ error: "forbidden" }, { status: 403 })
      : null,
}))

vi.mock("@/lib/rate-limit", () => ({
  applyRateLimit: vi.fn(async () => null),
  rateLimitKey: () => "teams",
  RATE_LIMITS: {
    authenticated: { prefix: "auth", maxRequests: 60, windowMs: 60_000 },
  },
}))

import { POST as checkoutRoute } from "./checkout/route"
import { POST as planRoute } from "./plan/route"
import { POST as portalRoute } from "./portal/route"
import { GET as getRoute } from "./route"

const TEAM_ID = "00000000-0000-4000-8000-0000000000aa"
const OTHER_TEAM_ID = "00000000-0000-4000-8000-0000000000bb"
const USER_ID = "00000000-0000-4000-8000-0000000000e1"
const BASE = `http://127.0.0.1:3002/teams/${TEAM_ID}/billing`

const admin = {
  user: { id: USER_ID },
  orgId: TEAM_ID,
  orgType: "team",
  orgSlug: "clinica-sol",
}

const params = (teamId = TEAM_ID) => ({ params: Promise.resolve({ teamId }) })

function post(
  route: typeof checkoutRoute,
  path: string,
  body?: unknown,
  teamId = TEAM_ID
) {
  return route(
    new Request(`${BASE}${path}`, {
      method: "POST",
      body: body === undefined ? undefined : JSON.stringify(body),
    }),
    params(teamId)
  )
}

beforeEach(() => {
  vi.clearAllMocks()
  mocks.readAuth.mockResolvedValue(admin)
  mocks.writeAuth.mockResolvedValue(admin)
})

describe("GET /teams/{teamId}/billing", () => {
  it("answers the plan, seats, plans and invoices with dates as strings", async () => {
    mocks.getClinicBilling.mockResolvedValue({
      subscription: {
        tier: "clinic_starter",
        status: "active",
        currentPeriodEnd: new Date("2027-01-11T00:00:00Z"),
        cancelAtPeriodEnd: false,
      },
      seats: { inUse: 3, included: 5 },
      plans: [],
      invoices: [
        {
          id: "in_1",
          number: "A-1",
          createdAt: new Date("2026-12-11T00:00:00Z"),
          status: "paid",
          total: 21600,
          currency: "eur",
          url: null,
        },
      ],
    })
    const res = await getRoute(new Request(BASE), params())
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body.subscription.currentPeriodEnd).toBe("2027-01-11T00:00:00.000Z")
    expect(body.invoices[0].createdAt).toBe("2026-12-11T00:00:00.000Z")
    expect(mocks.readAuth).toHaveBeenCalledWith(
      expect.any(Request),
      "billing:manage_org"
    )
  })

  it("refuses a team that is not the caller's active one", async () => {
    const res = await getRoute(new Request(BASE), params(OTHER_TEAM_ID))
    expect(res.status).toBe(403)
    expect(mocks.getClinicBilling).not.toHaveBeenCalled()
  })

  it("refuses a caller without billing rights", async () => {
    mocks.readAuth.mockRejectedValue(new Error("forbidden"))
    const res = await getRoute(new Request(BASE), params())
    expect(res.status).toBe(403)
  })
})

describe("POST /teams/{teamId}/billing/checkout", () => {
  it("returns to the clinic's Billing page, an address the server builds", async () => {
    mocks.startClinicCheckout.mockResolvedValue({
      id: "cs_1",
      clientSecret: "cs_secret",
    })
    const res = await post(checkoutRoute, "/checkout", {
      tier: "clinic_growth",
    })
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({
      sessionId: "cs_1",
      clientSecret: "cs_secret",
    })
    expect(mocks.startClinicCheckout).toHaveBeenCalledWith({
      orgId: TEAM_ID,
      actorUserId: USER_ID,
      tier: "clinic_growth",
      returnUrl:
        "https://dev.eleva.care/team/clinica-sol/billing?checkout_session_id={CHECKOUT_SESSION_ID}",
    })
    expect(mocks.writeAuth).toHaveBeenCalledWith(
      expect.any(Request),
      "billing:manage_org"
    )
  })

  it("takes no return address from the caller", async () => {
    const res = await post(checkoutRoute, "/checkout", {
      tier: "clinic_starter",
      returnUrl: "https://example.com",
    })
    expect(res.status).toBe(422)
    expect(mocks.startClinicCheckout).not.toHaveBeenCalled()
  })

  it("refuses an expert plan", async () => {
    const res = await post(checkoutRoute, "/checkout", { tier: "expert_top" })
    expect(res.status).toBe(422)
  })

  it("answers 409 SUBSCRIPTION_EXISTS when a plan is current", async () => {
    mocks.startClinicCheckout.mockRejectedValue(
      new mocks.ClinicBillingError("SUBSCRIPTION_EXISTS")
    )
    const res = await post(checkoutRoute, "/checkout", {
      tier: "clinic_starter",
    })
    expect(res.status).toBe(409)
    expect(await res.json()).toEqual({
      error: "SUBSCRIPTION_EXISTS",
      code: "SUBSCRIPTION_EXISTS",
    })
  })
})

describe("POST /teams/{teamId}/billing/plan", () => {
  it("moves the plan", async () => {
    mocks.changeClinicPlan.mockResolvedValue({
      tier: "clinic_growth",
      status: "active",
    })
    const res = await post(planRoute, "/plan", { tier: "clinic_growth" })
    expect(res.status).toBe(200)
    expect(mocks.changeClinicPlan).toHaveBeenCalledWith({
      orgId: TEAM_ID,
      actorUserId: USER_ID,
      tier: "clinic_growth",
    })
  })

  it("says how many seats are in use when the plan is too small", async () => {
    mocks.changeClinicPlan.mockRejectedValue(
      new mocks.PlanTooSmallError(7, 5, "clinic_starter")
    )
    const res = await post(planRoute, "/plan", { tier: "clinic_starter" })
    expect(res.status).toBe(409)
    expect(await res.json()).toEqual({
      error: "PLAN_TOO_SMALL",
      code: "PLAN_TOO_SMALL",
      seatsInUse: 7,
      included: 5,
    })
  })

  it("keeps Stripe's message out of the answer", async () => {
    mocks.changeClinicPlan.mockRejectedValue(
      new Error("No such subscription: sub_secret")
    )
    const res = await post(planRoute, "/plan", { tier: "clinic_growth" })
    expect(res.status).toBe(500)
    expect(await res.text()).not.toContain("sub_secret")
  })
})

describe("POST /teams/{teamId}/billing/portal", () => {
  it("opens the portal back to the clinic's Billing page", async () => {
    mocks.openClinicBillingPortal.mockResolvedValue({
      url: "https://billing.stripe.com/p/session/x",
    })
    const res = await post(portalRoute, "/portal")
    expect(res.status).toBe(200)
    expect(mocks.openClinicBillingPortal).toHaveBeenCalledWith(
      expect.objectContaining({
        returnUrl: "https://dev.eleva.care/team/clinica-sol/billing",
      })
    )
  })

  it("answers 409 NO_STRIPE_CUSTOMER", async () => {
    mocks.openClinicBillingPortal.mockRejectedValue(
      new mocks.ClinicBillingError("NO_STRIPE_CUSTOMER")
    )
    const res = await post(portalRoute, "/portal")
    expect(res.status).toBe(409)
  })
})
