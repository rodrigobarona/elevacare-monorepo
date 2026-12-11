import type Stripe from "stripe"
import { and, desc, eq, inArray } from "drizzle-orm"
import { withAudit } from "@eleva/audit"
import { countBillableSeats, main, withOrgContext } from "@eleva/db"
import { stripe } from "./client"
import { withSharedSeatLock } from "./seats"
import {
  CLINIC_PLAN_TIERS,
  CLINIC_SEAT_CAPS,
  CURRENT_SUBSCRIPTION_STATUSES,
  PlanTooSmallError,
  SEAT_PRICE_TYPE,
  isClinicPlanTier,
  type ClinicPlanTier,
} from "./seat-cap"
import {
  PRODUCT_KEYS,
  createBillingPortalSession,
  createSubscriptionCheckoutSession,
  getBillingCustomerForOrg,
  swapSubscriptionTier,
} from "./subscriptions"

/**
 * The clinic's Billing page (Phase 11.8): its plan, the seats it uses, the
 * plans it can choose and its past invoices; a first subscription through
 * Embedded Checkout, a plan change through our server, and Stripe's
 * portal for the card and billing details.
 *
 * Plan changes are ours, not the portal's: Stripe's portal cannot update a
 * subscription with more than one item, and a clinic's has two (the plan
 * and its seats).
 */

export type ClinicBillingErrorCode =
  | "NO_STRIPE_CUSTOMER"
  | "SUBSCRIPTION_EXISTS"
  | "PAYMENT_PENDING"
  | "NO_SUBSCRIPTION"
  | "PLAN_UNCHANGED"
  | "PLAN_NOT_FOUND"

export class ClinicBillingError extends Error {
  constructor(readonly code: ClinicBillingErrorCode) {
    super(code)
    this.name = "ClinicBillingError"
  }
}

/** A subscription still waiting for its first payment is shown, not used. */
const SHOWN_STATUSES = [...CURRENT_SUBSCRIPTION_STATUSES, "incomplete"] as const

export interface ClinicSubscription {
  tier: ClinicPlanTier
  status: string
  currentPeriodEnd: Date | null
  cancelAtPeriodEnd: boolean
}

export interface ClinicPlanOption {
  tier: ClinicPlanTier
  includedSeats: number
  currency: string
  /** Minor units (cents), per interval. */
  baseAmount: number
  seatAmount: number
  interval: string
}

export interface ClinicInvoice {
  id: string
  number: string | null
  createdAt: Date
  status: "paid" | "open" | "uncollectible"
  total: number
  currency: string
  url: string | null
}

export interface ClinicBilling {
  subscription: ClinicSubscription | null
  seats: { inUse: number; included: number }
  plans: ClinicPlanOption[]
  invoices: ClinicInvoice[]
}

/** The clinic's current plan, else its newest unpaid attempt, if any. */
export async function getClinicSubscription(
  orgId: string
): Promise<(ClinicSubscription & { stripeSubscriptionId: string }) | null> {
  const rows = await withOrgContext(orgId, (tx) =>
    tx
      .select({
        tier: main.billingSubscriptions.tier,
        status: main.billingSubscriptions.status,
        stripeSubscriptionId: main.billingSubscriptions.stripeSubscriptionId,
        currentPeriodEnd: main.billingSubscriptions.currentPeriodEnd,
        cancelAtPeriodEnd: main.billingSubscriptions.cancelAtPeriodEnd,
      })
      .from(main.billingSubscriptions)
      .where(
        and(
          eq(main.billingSubscriptions.orgId, orgId),
          inArray(main.billingSubscriptions.status, [...SHOWN_STATUSES]),
          inArray(main.billingSubscriptions.tier, CLINIC_PLAN_TIERS)
        )
      )
      // No limit: a clinic has a handful of rows, and the current plan
      // must be found however many attempts are newer.
      .orderBy(desc(main.billingSubscriptions.updatedAt))
  )
  // A current plan wins over a newer attempt still waiting for payment.
  const row = rows.find((r) => isCurrent(r)) ?? rows[0]
  if (!row) return null
  return { ...row, tier: row.tier as ClinicPlanTier }
}

function isCurrent(subscription: { status: string } | null): boolean {
  return (
    subscription !== null &&
    (CURRENT_SUBSCRIPTION_STATUSES as readonly string[]).includes(
      subscription.status
    )
  )
}

/** The two clinic plans as Stripe prices them now. */
export async function listClinicPlans(): Promise<ClinicPlanOption[]> {
  const tierByKey = new Map<string, ClinicPlanTier>(
    CLINIC_PLAN_TIERS.map((tier) => [PRODUCT_KEYS[tier], tier])
  )
  // One product per plan holds both prices: the plan and the seat.
  const products = await stripe().products.search({
    query: CLINIC_PLAN_TIERS.map(
      (tier) => `metadata["eleva_product_key"]:"${PRODUCT_KEYS[tier]}"`
    ).join(" OR "),
  })
  const plans: ClinicPlanOption[] = []
  for (const product of products.data) {
    const tier = tierByKey.get(product.metadata?.eleva_product_key ?? "")
    if (!tier || !product.active) continue
    const prices = await stripe().prices.list({
      product: product.id,
      active: true,
      type: "recurring",
      limit: 10,
    })
    const base = prices.data.find((p) => p.metadata.eleva_price_type === "base")
    const seat = prices.data.find(
      (p) => p.metadata.eleva_price_type === SEAT_PRICE_TYPE
    )
    if (!base || !seat) continue
    plans.push({
      tier,
      includedSeats: CLINIC_SEAT_CAPS[tier],
      currency: base.currency,
      baseAmount: base.unit_amount ?? 0,
      seatAmount: seat.unit_amount ?? 0,
      interval: base.recurring?.interval ?? "month",
    })
  }
  return plans.sort((a, b) => a.includedSeats - b.includedSeats)
}

/**
 * Drafts are not invoices yet, and a void one was never owed: the first
 * invoice of an unpaid attempt, voided when its subscription is cancelled.
 */
const SHOWN_INVOICE_STATUSES = new Set(["paid", "open", "uncollectible"])

/**
 * The clinic's last twelve invoices from Stripe, without drafts, voids or
 * the open first invoice of an unfinished attempt.
 */
export async function listClinicInvoices(
  stripeCustomerId: string
): Promise<ClinicInvoice[]> {
  // Page past the invoices left out below until twelve are shown.
  const shown: Array<Stripe.Invoice & { id: string }> = []
  for await (const invoice of stripe().invoices.list({
    customer: stripeCustomerId,
    limit: 24,
  })) {
    if (
      typeof invoice.id === "string" &&
      SHOWN_INVOICE_STATUSES.has(invoice.status ?? "") &&
      // The open first invoice of an attempt is Checkout's to collect,
      // not a bill: the clinic has not chosen that plan yet.
      !(
        invoice.status === "open" &&
        invoice.billing_reason === "subscription_create"
      )
    ) {
      shown.push(invoice as Stripe.Invoice & { id: string })
      if (shown.length === 12) break
    }
  }
  return shown.map((invoice) => ({
    id: invoice.id,
    number: invoice.number,
    createdAt: new Date(invoice.created * 1000),
    status: invoice.status as ClinicInvoice["status"],
    total: invoice.total,
    currency: invoice.currency,
    url: invoice.hosted_invoice_url ?? null,
  }))
}

/** Everything the Billing page shows, in one read. */
export async function getClinicBilling(orgId: string): Promise<ClinicBilling> {
  const [subscription, inUse, plans, customer] = await Promise.all([
    getClinicSubscription(orgId),
    countBillableSeats(orgId),
    listClinicPlans(),
    getBillingCustomerForOrg(orgId),
  ])
  const invoices = customer
    ? await listClinicInvoices(customer.stripeCustomerId)
    : []
  // Without a current plan the clinic is held to Starter's seats.
  const plan: ClinicPlanTier = isCurrent(subscription)
    ? subscription!.tier
    : "clinic_starter"
  return {
    subscription: subscription
      ? {
          tier: subscription.tier,
          status: subscription.status,
          currentPeriodEnd: subscription.currentPeriodEnd,
          cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
        }
      : null,
    seats: { inUse, included: CLINIC_SEAT_CAPS[plan] },
    plans,
    invoices,
  }
}

async function requireCustomer(orgId: string): Promise<string> {
  const customer = await getBillingCustomerForOrg(orgId)
  if (!customer) throw new ClinicBillingError("NO_STRIPE_CUSTOMER")
  return customer.stripeCustomerId
}

/**
 * A first plan for the clinic, paid in Embedded Checkout. Refused while
 * the clinic has a plan, in our database or in Stripe (a webhook can lag),
 * or a first payment Stripe is still processing: that plan is changed,
 * not bought twice. Before the new session, unpaid attempts without a
 * card are cancelled; after it, any other open Checkout for a clinic plan
 * is expired, so only one attempt can ever be paid.
 */
export async function startClinicCheckout(input: {
  orgId: string
  actorUserId: string
  tier: ClinicPlanTier
  returnUrl: string
}): Promise<{ id: string; clientSecret: string }> {
  // One attempt at a time per clinic (two admins, two tabs): each one sees
  // the sessions before it and expires them.
  return withSharedSeatLock(input.orgId, () => startCheckoutUnderLock(input))
}

async function startCheckoutUnderLock(input: {
  orgId: string
  actorUserId: string
  tier: ClinicPlanTier
  returnUrl: string
}): Promise<{ id: string; clientSecret: string }> {
  if (isCurrent(await getClinicSubscription(input.orgId))) {
    throw new ClinicBillingError("SUBSCRIPTION_EXISTS")
  }
  // The plan must hold the experts already publishing (the page offers only
  // plans that fit; an API caller might not). Read under the seat lock.
  const seatsInUse = await countBillableSeats(input.orgId)
  if (seatsInUse > CLINIC_SEAT_CAPS[input.tier]) {
    throw new PlanTooSmallError(
      seatsInUse,
      CLINIC_SEAT_CAPS[input.tier],
      input.tier
    )
  }
  const customerId = await requireCustomer(input.orgId)
  const subscriptions = await listClinicStripeSubscriptions(customerId)
  if (subscriptions.some(isCurrent)) {
    // Stripe has a plan our webhook mirror hasn't caught up with yet.
    throw new ClinicBillingError("SUBSCRIPTION_EXISTS")
  }
  if (subscriptions.some(isPaymentUnderway)) {
    throw new ClinicBillingError("PAYMENT_PENDING")
  }
  for (const subscription of subscriptions) {
    if (subscription.status === "incomplete") {
      await cancelUnpaidAttempt(input, subscription.id)
    }
  }
  let session: { id: string; clientSecret: string }
  try {
    session = await createSubscriptionCheckoutSession({
      customerId,
      orgId: input.orgId,
      actorUserId: input.actorUserId,
      tier: input.tier,
      returnUrl: input.returnUrl,
      // A fresh session every time: the lock and the expiry below do what
      // the ten-minute idempotency key does elsewhere, and a reused key
      // would hand back a session this function has since expired.
      attempt: crypto.randomUUID(),
    })
  } catch (err) {
    if (err instanceof Error && err.message.includes("not found in Stripe")) {
      throw new ClinicBillingError("PLAN_NOT_FOUND")
    }
    throw err
  }
  let after: Stripe.Subscription[]
  try {
    await expireOtherClinicCheckouts(input, customerId, session.id)
    // An earlier Checkout completed between the check above and the expiry
    // pass is no longer "open" to expire: the check below catches it.
    after = await listClinicStripeSubscriptions(customerId)
  } catch (err) {
    // We could not confirm this is the only payable attempt: never hand it
    // out. If closing it fails too, the original error still surfaces and
    // Stripe ends the session within a day on its own.
    await expireCheckout(input, session.id, "replaced_by_newer_checkout").catch(
      (expireErr: unknown) =>
        console.error(
          `[clinic-billing] could not expire checkout ${session.id}`,
          expireErr instanceof Error ? expireErr.message : expireErr
        )
    )
    throw err
  }
  if (after.some(isCurrent) || after.some(isPaymentUnderway)) {
    await expireCheckout(input, session.id, "plan_paid_meanwhile")
    throw new ClinicBillingError(
      after.some(isCurrent) ? "SUBSCRIPTION_EXISTS" : "PAYMENT_PENDING"
    )
  }
  return session
}

const CLINIC_TIERS = new Set<string>(CLINIC_PLAN_TIERS)

function isClinicSubscription(subscription: Stripe.Subscription): boolean {
  return CLINIC_TIERS.has(subscription.metadata?.eleva_tier ?? "")
}

/** The clinic's plan subscriptions in Stripe that are not over. */
async function listClinicStripeSubscriptions(
  customerId: string
): Promise<Stripe.Subscription[]> {
  const found: Stripe.Subscription[] = []
  for await (const subscription of stripe().subscriptions.list({
    customer: customerId,
    status: "all",
    limit: 100,
  })) {
    if (
      isClinicSubscription(subscription) &&
      [...CURRENT_SUBSCRIPTION_STATUSES, "incomplete"].includes(
        subscription.status as (typeof CURRENT_SUBSCRIPTION_STATUSES)[number]
      )
    ) {
      found.push(subscription)
    }
  }
  return found
}

/**
 * A first payment on its way: Checkout leaves its card on the
 * subscription, so an unpaid attempt with a card is a payment Stripe is
 * still processing (3D Secure, a bank debit), never something to cancel.
 * Stripe ends it within a day if it fails. Provisioning's attempt has no
 * card.
 */
function isPaymentUnderway(subscription: Stripe.Subscription): boolean {
  return (
    subscription.status === "incomplete" &&
    subscription.default_payment_method !== null
  )
}

/**
 * Cancels an unpaid attempt with no card: the one provisioning starts for
 * every new clinic, which nobody can pay. Left alone, its open invoice
 * could be paid later next to a Checkout plan. Stripe voids the invoice.
 */
async function cancelUnpaidAttempt(
  input: { orgId: string; actorUserId: string },
  subscriptionId: string
): Promise<void> {
  // Stripe first, outside the database transaction; the audit row follows.
  await stripe().subscriptions.cancel(subscriptionId)
  await withAudit(
    { orgId: input.orgId, actorUserId: input.actorUserId },
    async (_tx, ctx) => {
      await ctx.emit({
        entity: "billing_subscription",
        action: "canceled",
        entityId: subscriptionId,
        payload: {
          stripeSubscriptionId: subscriptionId,
          reason: "unpaid_attempt_replaced",
        },
      })
    }
  )
}

/**
 * Expires every other open Checkout for a clinic plan: one in another tab,
 * by another admin, or for the other plan. The session just made is kept.
 */
async function expireOtherClinicCheckouts(
  input: { orgId: string; actorUserId: string },
  customerId: string,
  keepId: string
): Promise<void> {
  // Collect every page first, then expire: expiring while paging would
  // shift the list under the cursor.
  const stale: string[] = []
  for await (const session of stripe().checkout.sessions.list({
    customer: customerId,
    status: "open",
    limit: 100,
  })) {
    if (session.id === keepId) continue
    if (!CLINIC_TIERS.has(session.metadata?.eleva_tier ?? "")) continue
    stale.push(session.id)
  }
  for (const id of stale) {
    await expireCheckout(input, id, "replaced_by_newer_checkout")
  }
}

async function expireCheckout(
  input: { orgId: string; actorUserId: string },
  sessionId: string,
  reason: "replaced_by_newer_checkout" | "plan_paid_meanwhile"
): Promise<void> {
  // Stripe first, outside the database transaction; the audit row follows.
  await stripe().checkout.sessions.expire(sessionId)
  await withAudit(
    { orgId: input.orgId, actorUserId: input.actorUserId },
    async (_tx, ctx) => {
      await ctx.emit({
        entity: "billing_checkout",
        action: "expired",
        entityId: sessionId,
        payload: { stripeCheckoutSessionId: sessionId, reason },
      })
    }
  )
}

/**
 * Moves the clinic's current plan to `tier`. Stripe prorates the
 * difference by the day onto the next invoice (A-03); nothing is charged
 * now. Refused when the clinic uses more seats than `tier` includes
 * (`PlanTooSmallError`, checked under the seat lock).
 */
export async function changeClinicPlan(input: {
  orgId: string
  actorUserId: string
  tier: ClinicPlanTier
}): Promise<{ tier: ClinicPlanTier; status: string }> {
  const mirrored = await getClinicSubscription(input.orgId)
  if (!mirrored) throw new ClinicBillingError("NO_SUBSCRIPTION")
  // Decided under the seat lock from Stripe's live subscription, not the
  // webhook mirror: a change made a moment ago (or by a request running at
  // the same time) may not have reached our database yet.
  let fromTier: ClinicPlanTier | null = null
  const updated = await swapSubscriptionTier({
    subscriptionId: mirrored.stripeSubscriptionId,
    newTier: input.tier,
    orgId: input.orgId,
    check: (live) => {
      const liveTier = live.metadata?.eleva_tier
      if (!isCurrent(live) || !isClinicPlanTier(liveTier)) {
        throw new ClinicBillingError("NO_SUBSCRIPTION")
      }
      if (liveTier === input.tier) {
        throw new ClinicBillingError("PLAN_UNCHANGED")
      }
      fromTier = liveTier as ClinicPlanTier
    },
  })
  if (!updated) throw new ClinicBillingError("PLAN_NOT_FOUND")

  await withAudit(
    { orgId: input.orgId, actorUserId: input.actorUserId },
    async (_tx, ctx) => {
      await ctx.emit({
        entity: "billing_subscription",
        action: "updated",
        entityId: updated.id,
        payload: {
          stripeSubscriptionId: updated.id,
          fromTier,
          toTier: input.tier,
        },
      })
    }
  )
  return { tier: input.tier, status: updated.status }
}

/** Stripe's portal, for the card, the billing details and cancelling. */
export async function openClinicBillingPortal(input: {
  orgId: string
  actorUserId: string
  returnUrl: string
  configurationId?: string
}): Promise<{ url: string }> {
  const customerId = await requireCustomer(input.orgId)
  const session = await createBillingPortalSession({
    customerId,
    orgId: input.orgId,
    actorUserId: input.actorUserId,
    returnUrl: input.returnUrl,
    configurationId: input.configurationId,
  })
  return { url: session.url }
}
