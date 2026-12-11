import { beforeEach, describe, expect, it, vi } from "vitest"

const { fake, emitted, auditOptions, state } = vi.hoisted(() => ({
  fake: {
    products: { search: vi.fn() },
    prices: { list: vi.fn() },
    invoices: { list: vi.fn() },
    subscriptions: { list: vi.fn(), cancel: vi.fn(), retrieve: vi.fn() },
    checkout: { sessions: { list: vi.fn(), expire: vi.fn() } },
  },
  emitted: [] as unknown[],
  auditOptions: [] as unknown[],
  state: {
    subscriptionRows: [] as Array<Record<string, unknown>>,
    seats: 0,
    customer: { stripeCustomerId: "cus_1" } as {
      stripeCustomerId: string
    } | null,
  },
}))

vi.mock("./client", () => ({ stripe: () => fake }))

const seatLock = vi.hoisted(() => ({
  withSharedSeatLock: vi.fn(
    async (_orgId: string, fn: () => Promise<unknown>) => fn()
  ),
}))
vi.mock("./seats", () => seatLock)
vi.mock("@eleva/db", () => {
  // The query builder as the module uses it: select → from → where →
  // orderBy, answering the rows this test set.
  const chain = {
    select: () => chain,
    from: () => chain,
    where: () => chain,
    orderBy: async () => state.subscriptionRows,
  }
  return {
    countBillableSeats: async () => state.seats,
    main: { billingSubscriptions: {} },
    withOrgContext: async (_orgId: string, fn: (tx: unknown) => unknown) =>
      fn(chain),
    listBillableSeatUserIds: vi.fn(),
  }
})
vi.mock("@eleva/audit", () => ({
  withAudit: async (
    options: unknown,
    fn: (tx: unknown, ctx: { emit: (event: unknown) => void }) => unknown
  ) => {
    auditOptions.push(options)
    return fn({}, { emit: (event) => void emitted.push(event) })
  },
}))
const subscriptions = vi.hoisted(() => ({
  createSubscriptionCheckoutSession: vi.fn(),
  createBillingPortalSession: vi.fn(),
  swapSubscriptionTier: vi.fn(),
}))
vi.mock("./subscriptions", () => ({
  PRODUCT_KEYS: {
    clinic_starter: "eleva_clinic_starter",
    clinic_growth: "eleva_clinic_growth",
  },
  getBillingCustomerForOrg: async () => state.customer,
  ...subscriptions,
}))

import {
  ClinicBillingError,
  changeClinicPlan,
  getClinicBilling,
  startClinicCheckout,
} from "./clinic-billing"
import { PlanTooSmallError } from "./seat-cap"

function subscription(tier: string, status: string) {
  // Stripe's live copy agrees with the mirror unless a test says otherwise.
  fake.subscriptions.retrieve.mockResolvedValue({
    id: "sub_1",
    status,
    metadata: { eleva_tier: tier },
  })
  state.subscriptionRows = [
    {
      tier,
      status,
      stripeSubscriptionId: "sub_1",
      currentPeriodEnd: new Date("2027-01-11T00:00:00Z"),
      cancelAtPeriodEnd: false,
    },
  ]
}

/** The two clinic products as `seed-products.ts` makes them. */
function seedCatalogue() {
  fake.products.search.mockResolvedValue({
    data: [
      {
        id: "prod_growth",
        active: true,
        metadata: { eleva_product_key: "eleva_clinic_growth" },
      },
      {
        id: "prod_starter",
        active: true,
        metadata: { eleva_product_key: "eleva_clinic_starter" },
      },
    ],
  })
  fake.prices.list.mockImplementation(
    async ({ product }: { product: string }) => {
      const growth = product === "prod_growth"
      return {
        data: [
          {
            currency: "eur",
            unit_amount: growth ? 19900 : 9900,
            recurring: { interval: "month" },
            metadata: { eleva_price_type: "base" },
          },
          {
            currency: "eur",
            unit_amount: growth ? 2900 : 3900,
            recurring: { interval: "month" },
            metadata: { eleva_price_type: "per_seat" },
          },
        ],
      }
    }
  )
}

/** Stripe's list result: awaitable for one page, async-iterable for all. */
function stripeList<T>(items: T[]) {
  return Object.assign(Promise.resolve({ data: items }), {
    async *[Symbol.asyncIterator]() {
      yield* items
    },
  })
}

function stripeSubscriptions(items: Array<Record<string, unknown>>) {
  fake.subscriptions.list.mockImplementation(() => stripeList(items))
}

beforeEach(() => {
  vi.clearAllMocks()
  emitted.length = 0
  auditOptions.length = 0
  // The real swap runs `check` on Stripe's live subscription under the
  // lock before changing anything.
  subscriptions.swapSubscriptionTier.mockImplementation(
    async (args: { check?: (live: unknown) => void }) => {
      args.check?.(await fake.subscriptions.retrieve("sub_1"))
      return { id: "sub_1", status: "active" }
    }
  )
  state.subscriptionRows = []
  state.seats = 0
  state.customer = { stripeCustomerId: "cus_1" }
  seedCatalogue()
  fake.invoices.list.mockImplementation(() => stripeList([]))
  stripeSubscriptions([])
  fake.checkout.sessions.list.mockImplementation(() => stripeList([]))
  subscriptions.createSubscriptionCheckoutSession.mockResolvedValue({
    id: "cs_1",
    clientSecret: "secret",
  })
})

describe("getClinicBilling", () => {
  it("shows both plans, smallest first, with Stripe's prices", async () => {
    const billing = await getClinicBilling("org_1")
    expect(billing.plans).toEqual([
      {
        tier: "clinic_starter",
        includedSeats: 5,
        currency: "eur",
        baseAmount: 9900,
        seatAmount: 3900,
        interval: "month",
      },
      {
        tier: "clinic_growth",
        includedSeats: 20,
        currency: "eur",
        baseAmount: 19900,
        seatAmount: 2900,
        interval: "month",
      },
    ])
  })

  it("counts seats against the current plan", async () => {
    subscription("clinic_growth", "active")
    state.seats = 7
    const billing = await getClinicBilling("org_1")
    expect(billing.seats).toEqual({ inUse: 7, included: 20 })
    expect(billing.subscription?.tier).toBe("clinic_growth")
  })

  it("holds a clinic waiting for its first payment to Starter's seats", async () => {
    subscription("clinic_growth", "incomplete")
    state.seats = 2
    const billing = await getClinicBilling("org_1")
    expect(billing.subscription?.status).toBe("incomplete")
    expect(billing.seats).toEqual({ inUse: 2, included: 5 })
  })

  it("lists invoices without drafts, voids or an unfinished first invoice", async () => {
    fake.invoices.list.mockImplementation(() =>
      stripeList([
        {
          id: "in_1",
          number: "ELV-0001",
          created: 1_765_000_000,
          status: "paid",
          total: 12800,
          currency: "eur",
          hosted_invoice_url: "https://invoice.stripe.com/i/1",
        },
        { id: "in_2", status: "draft", created: 1, total: 0, currency: "eur" },
        {
          id: "in_3",
          status: "void",
          created: 1,
          total: 9900,
          currency: "eur",
        },
        {
          id: "in_4",
          status: "open",
          billing_reason: "subscription_create",
          created: 1,
          total: 9900,
          currency: "eur",
        },
      ])
    )
    const billing = await getClinicBilling("org_1")
    expect(billing.invoices).toEqual([
      {
        id: "in_1",
        number: "ELV-0001",
        createdAt: new Date(1_765_000_000 * 1000),
        status: "paid",
        total: 12800,
        currency: "eur",
        url: "https://invoice.stripe.com/i/1",
      },
    ])
  })

  it("asks Stripe for no invoices when the clinic has no customer", async () => {
    state.customer = null
    const billing = await getClinicBilling("org_1")
    expect(billing.invoices).toEqual([])
    expect(fake.invoices.list).not.toHaveBeenCalled()
  })
})

describe("startClinicCheckout", () => {
  const input = {
    orgId: "org_1",
    actorUserId: "user_1",
    tier: "clinic_starter" as const,
    returnUrl: "https://eleva.care/team/clinic/billing",
  }

  it("opens Checkout for a clinic without a plan", async () => {
    subscriptions.createSubscriptionCheckoutSession.mockResolvedValue({
      id: "cs_1",
      clientSecret: "secret",
    })
    await expect(startClinicCheckout(input)).resolves.toEqual({
      id: "cs_1",
      clientSecret: "secret",
    })
    expect(
      subscriptions.createSubscriptionCheckoutSession
    ).toHaveBeenCalledWith({
      customerId: "cus_1",
      ...input,
      attempt: expect.stringMatching(/^[0-9a-f-]{36}$/),
    })
    // One attempt at a time per clinic.
    expect(seatLock.withSharedSeatLock).toHaveBeenCalledWith(
      "org_1",
      expect.any(Function)
    )
  })

  it("cancels an unpaid attempt without a card, so it can't be paid later", async () => {
    stripeSubscriptions([
      {
        id: "sub_provisioned",
        status: "incomplete",
        default_payment_method: null,
        metadata: { eleva_tier: "clinic_starter" },
      },
      {
        id: "sub_other",
        status: "incomplete",
        default_payment_method: null,
        metadata: { eleva_tier: "expert_top" },
      },
    ])
    await startClinicCheckout(input)
    expect(fake.subscriptions.list).toHaveBeenCalledWith({
      customer: "cus_1",
      status: "all",
      limit: 100,
    })
    expect(fake.subscriptions.cancel.mock.calls).toEqual([["sub_provisioned"]])
    expect(emitted).toEqual([
      expect.objectContaining({
        entity: "billing_subscription",
        action: "canceled",
        entityId: "sub_provisioned",
      }),
    ])
  })

  it("refuses while Stripe still processes a first payment", async () => {
    stripeSubscriptions([
      {
        id: "sub_paying",
        status: "incomplete",
        default_payment_method: "pm_1",
        metadata: { eleva_tier: "clinic_starter" },
      },
    ])
    await expect(startClinicCheckout(input)).rejects.toMatchObject({
      code: "PAYMENT_PENDING",
    })
    expect(fake.subscriptions.cancel).not.toHaveBeenCalled()
    expect(
      subscriptions.createSubscriptionCheckoutSession
    ).not.toHaveBeenCalled()
  })

  it("refuses when Stripe has a plan our database hasn't heard of yet", async () => {
    stripeSubscriptions([
      {
        id: "sub_live",
        status: "active",
        default_payment_method: "pm_1",
        metadata: { eleva_tier: "clinic_growth" },
      },
    ])
    await expect(startClinicCheckout(input)).rejects.toMatchObject({
      code: "SUBSCRIPTION_EXISTS",
    })
  })

  it("closes its session when an earlier Checkout was paid meanwhile", async () => {
    let calls = 0
    fake.subscriptions.list.mockImplementation(() =>
      stripeList(
        calls++ === 0
          ? []
          : [
              {
                id: "sub_paid",
                status: "active",
                default_payment_method: "pm_1",
                metadata: { eleva_tier: "clinic_growth" },
              },
            ]
      )
    )
    await expect(startClinicCheckout(input)).rejects.toMatchObject({
      code: "SUBSCRIPTION_EXISTS",
    })
    expect(fake.checkout.sessions.expire.mock.calls).toEqual([["cs_1"]])
  })

  it("expires every other open Checkout for a clinic plan", async () => {
    fake.checkout.sessions.list.mockImplementation(() =>
      stripeList([
        { id: "cs_1", metadata: { eleva_tier: "clinic_starter" } },
        { id: "cs_old", metadata: { eleva_tier: "clinic_growth" } },
        { id: "cs_expert", metadata: { eleva_tier: "expert_top" } },
      ])
    )
    await startClinicCheckout(input)
    expect(fake.checkout.sessions.list).toHaveBeenCalledWith({
      customer: "cus_1",
      status: "open",
      limit: 100,
    })
    expect(fake.checkout.sessions.expire.mock.calls).toEqual([["cs_old"]])
    expect(emitted).toEqual([
      expect.objectContaining({
        entity: "billing_checkout",
        action: "expired",
        entityId: "cs_old",
      }),
    ])
  })

  it("refuses a second plan while one is current", async () => {
    subscription("clinic_starter", "past_due")
    await expect(startClinicCheckout(input)).rejects.toMatchObject({
      code: "SUBSCRIPTION_EXISTS",
    })
    expect(
      subscriptions.createSubscriptionCheckoutSession
    ).not.toHaveBeenCalled()
  })

  it("lets a clinic try again after an unpaid attempt", async () => {
    subscription("clinic_starter", "incomplete")
    subscriptions.createSubscriptionCheckoutSession.mockResolvedValue({
      id: "cs_2",
      clientSecret: "secret",
    })
    await expect(startClinicCheckout(input)).resolves.toMatchObject({
      id: "cs_2",
    })
  })

  it("refuses a plan too small for the experts already publishing", async () => {
    state.seats = 6
    await expect(startClinicCheckout(input)).rejects.toBeInstanceOf(
      PlanTooSmallError
    )
    expect(fake.subscriptions.cancel).not.toHaveBeenCalled()
    expect(
      subscriptions.createSubscriptionCheckoutSession
    ).not.toHaveBeenCalled()
  })

  it("closes its own session when the final check fails", async () => {
    let calls = 0
    fake.subscriptions.list.mockImplementation(() => {
      if (calls++ === 0) return stripeList([])
      throw new Error("Stripe is down")
    })
    await expect(startClinicCheckout(input)).rejects.toThrow("Stripe is down")
    expect(fake.checkout.sessions.expire.mock.calls).toEqual([["cs_1"]])
  })

  it("needs the clinic's Stripe customer", async () => {
    state.customer = null
    await expect(startClinicCheckout(input)).rejects.toBeInstanceOf(
      ClinicBillingError
    )
  })
})

describe("changeClinicPlan", () => {
  const input = {
    orgId: "org_1",
    actorUserId: "user_1",
    tier: "clinic_growth" as const,
  }

  it("moves the current plan and records who did it", async () => {
    subscription("clinic_starter", "active")
    await expect(changeClinicPlan(input)).resolves.toEqual({
      tier: "clinic_growth",
      status: "active",
    })
    expect(subscriptions.swapSubscriptionTier).toHaveBeenCalledWith({
      subscriptionId: "sub_1",
      newTier: "clinic_growth",
      orgId: "org_1",
      check: expect.any(Function),
    })
    expect(emitted).toEqual([
      expect.objectContaining({
        entity: "billing_subscription",
        action: "updated",
        payload: expect.objectContaining({
          fromTier: "clinic_starter",
          toTier: "clinic_growth",
        }),
      }),
    ])
    expect(auditOptions).toEqual([{ orgId: "org_1", actorUserId: "user_1" }])
  })

  it("decides from Stripe's live plan, not a mirror the webhook hasn't updated", async () => {
    // The mirror still says Growth; Stripe already moved the clinic to
    // Starter, so moving to Growth is a real change.
    subscription("clinic_growth", "active")
    fake.subscriptions.retrieve.mockResolvedValue({
      id: "sub_1",
      status: "active",
      metadata: { eleva_tier: "clinic_starter" },
    })
    await changeClinicPlan(input)
    expect(emitted).toEqual([
      expect.objectContaining({
        payload: expect.objectContaining({
          fromTier: "clinic_starter",
          toTier: "clinic_growth",
        }),
      }),
    ])
  })

  it("refuses the plan the clinic is already on, read under the lock", async () => {
    // The mirror still says Starter; a request a moment earlier already
    // moved Stripe to Growth.
    subscription("clinic_starter", "active")
    fake.subscriptions.retrieve.mockResolvedValue({
      id: "sub_1",
      status: "active",
      metadata: { eleva_tier: "clinic_growth" },
    })
    await expect(changeClinicPlan(input)).rejects.toMatchObject({
      code: "PLAN_UNCHANGED",
    })
    expect(emitted).toEqual([])
  })

  it("refuses without a current plan", async () => {
    subscription("clinic_starter", "incomplete")
    await expect(changeClinicPlan(input)).rejects.toMatchObject({
      code: "NO_SUBSCRIPTION",
    })
    expect(emitted).toEqual([])
  })
})
