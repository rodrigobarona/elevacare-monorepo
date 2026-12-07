import { logError } from "@eleva/observability"
import { and, eq, inArray, isNull, ne, or } from "drizzle-orm"
import { withAudit } from "@eleva/audit"
import {
  domainEventWritten,
  lockMemberHealthConsentInvariant,
  main,
  withPlatformAdminContext,
  type Tx,
} from "@eleva/db"
import { resolveApprovalDeadline } from "@eleva/config"
import type { BookingBillingAddress } from "@eleva/db/schema"
import { emitBookingNotificationEvent } from "./emit-domain-event"
import { ensureSessionRow } from "./ensure-session-row"
import { emitPaymentFailedEvent } from "./emit-payment-event"
import { persistIntakeAfterConfirm } from "./persist-booking-intake"
import { isUniqueViolation } from "./pg-errors"
import { hashReservationToken } from "./reservation-token"
import { timingSafeEqual } from "node:crypto"

const BOOKING_LINK_ID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export { hashReservationToken }

/** The booking Checkout Session behind an intent (`ui_mode: "elements"`). */
export type BookingCheckoutConfirmSnapshot = {
  checkoutSessionId: string
  amountSubtotal: number | null
  amountTotal: number | null
  currency: string | null
  /** Eleva-funded promotion code discount (founder 2026-10-29). */
  discountCents: number
  promotionCodeId: string | null
  customerId: string | null
  taxId: string | null
  businessName: string | null
  billingAddress: BookingBillingAddress | null
}

export type BookingPaymentIntentSnapshot = {
  id: string
  status: string
  amount: number
  currency: string
  metadata: {
    reservationId?: string
    bookingId?: string
    expertOrgId?: string
  }
  paymentMethodType?: string | null
  /**
   * Present (possibly null when Stripe has no matching session) only for
   * intents created by a booking Checkout Session.
   */
  checkout?: BookingCheckoutConfirmSnapshot | null
}

export type ConfirmBookingPaymentInput = {
  reservationId: string
  paymentIntentId: string
  source: "public" | "webhook"
  reservationToken?: string
  sessionUserId?: string
  retrieveIntent: (
    paymentIntentId: string
  ) => Promise<BookingPaymentIntentSnapshot>
}

export type ConfirmBookingPaymentResult =
  | {
      ok: true
      alreadyConfirmed: boolean
      bookingId: string
      orgId: string
      status: "confirmed" | "awaiting_confirmation"
      approvalDeadlineAt?: string
      /**
       * The guest's own contact details, for the thank-you page after a
       * payment redirect (the browser keeps no copy). Public path only.
       */
      contact?: BookingGuestContact
    }
  | {
      ok: false
      error: "not_found" | "payment_mismatch" | "unavailable" | "db_error"
    }

export type BookingGuestContact = {
  name: string
  email: string
  phone?: string
}

/** How long after payment the confirm answer still carries the contact. */
export const CONFIRM_CONTACT_WINDOW_MS = 30 * 60 * 1000

/**
 * The contact goes back only on the confirmation itself or shortly after
 * the payment (the thank-you page after a redirect, a refresh, a webhook
 * that confirmed first). A token replayed later gets no personal data.
 * `paidAt` null means this request (or one racing it) is recording the
 * payment now.
 */
export function confirmContactInWindow(
  contact: BookingGuestContact | undefined,
  paidAt: Date | null,
  now: Date = new Date()
): BookingGuestContact | undefined {
  if (!contact) return undefined
  if (!paidAt) return contact
  return now.getTime() - paidAt.getTime() <= CONFIRM_CONTACT_WINDOW_MS
    ? contact
    : undefined
}

/** The guest columns of a booking, or nothing for a signed-in member. */
export function bookingGuestContact(booking: {
  guestEmail: string | null
  guestName: string | null
  guestPhone: string | null
}): BookingGuestContact | undefined {
  if (!booking.guestEmail) return undefined
  return {
    name: booking.guestName ?? "",
    email: booking.guestEmail,
    ...(booking.guestPhone ? { phone: booking.guestPhone } : {}),
  }
}

export { isUniqueViolation }

function tokensMatch(storedHash: string, reservationToken: string): boolean {
  const computed = Buffer.from(hashReservationToken(reservationToken))
  const stored = Buffer.from(storedHash)
  return computed.length === stored.length && timingSafeEqual(computed, stored)
}

export function authorizeConfirmAccess(input: {
  capabilityHash: string
  reservationToken: string
  reservationUserId: string | null
  sessionUserId?: string
  status: string
  linkRevoked: boolean
  hasBoundIntent: boolean
}): "ok" | "not_found" {
  if (!tokensMatch(input.capabilityHash, input.reservationToken)) {
    return "not_found"
  }
  if (
    input.reservationUserId &&
    input.reservationUserId !== input.sessionUserId
  ) {
    return "not_found"
  }
  if (input.status !== "active" && input.status !== "converted") {
    return "not_found"
  }
  if (input.linkRevoked && !input.hasBoundIntent) {
    return "not_found"
  }
  return "ok"
}

/**
 * Plain intents must charge the list price. Checkout Session intents may
 * charge less only by a Stripe discount: the session subtotal is the list
 * price and the intent amount is the session total.
 */
export function amountsMatch(
  intent: BookingPaymentIntentSnapshot,
  priceCents: number,
  currency: string
): boolean {
  if (intent.currency.toLowerCase() !== currency.toLowerCase()) return false
  if (intent.checkout === undefined) return intent.amount === priceCents
  const checkout = intent.checkout
  if (!checkout) return false
  return (
    checkout.currency?.toLowerCase() === currency.toLowerCase() &&
    checkout.amountSubtotal === priceCents &&
    checkout.amountTotal === intent.amount &&
    checkout.discountCents === priceCents - intent.amount &&
    checkout.discountCents >= 0
  )
}

/**
 * Checkout Sessions confirm path: proves the caller holds the reservation
 * capability and names the session bound to it, before any Stripe call.
 */
export async function authorizeCheckoutSessionConfirm(input: {
  reservationId: string
  reservationToken: string
  checkoutSessionId: string
  sessionUserId?: string
}): Promise<boolean> {
  const [reservation] = await withPlatformAdminContext(async (tx) =>
    tx
      .select({
        capabilityHash: main.slotReservations.capabilityHash,
        userId: main.slotReservations.userId,
        status: main.slotReservations.status,
        stripeCheckoutSessionId: main.slotReservations.stripeCheckoutSessionId,
      })
      .from(main.slotReservations)
      .where(eq(main.slotReservations.id, input.reservationId))
      .limit(1)
  )
  if (!reservation) return false
  if (reservation.stripeCheckoutSessionId !== input.checkoutSessionId) {
    return false
  }
  if (!tokensMatch(reservation.capabilityHash, input.reservationToken)) {
    return false
  }
  if (reservation.userId && reservation.userId !== input.sessionUserId) {
    return false
  }
  return reservation.status === "active" || reservation.status === "converted"
}

export async function confirmBookingPayment(
  input: ConfirmBookingPaymentInput
): Promise<ConfirmBookingPaymentResult> {
  if (input.source === "public" && !input.reservationToken) {
    return { ok: false, error: "not_found" }
  }

  let loaded
  try {
    loaded = await loadConfirmTarget(input.reservationId, input.paymentIntentId)
  } catch (err) {
    logError("[bookings/confirm] load failed", err)
    return { ok: false, error: "db_error" }
  }
  if (!loaded) return { ok: false, error: "not_found" }

  const { reservation, booking, payment, foreignPayment, linkRevoked } = loaded

  if (input.source === "public") {
    const access = authorizeConfirmAccess({
      capabilityHash: reservation.capabilityHash,
      reservationToken: input.reservationToken as string,
      reservationUserId: reservation.userId,
      sessionUserId: input.sessionUserId,
      status: reservation.status,
      linkRevoked,
      hasBoundIntent: Boolean(
        reservation.stripePaymentIntentId ?? reservation.stripeCheckoutSessionId
      ),
    })
    if (access === "not_found") return { ok: false, error: "not_found" }
  }
  const contact =
    input.source === "public" ? bookingGuestContact(booking) : undefined

  let intent: BookingPaymentIntentSnapshot
  try {
    intent = await input.retrieveIntent(input.paymentIntentId)
  } catch (err) {
    logError("[bookings/confirm] Stripe retrieve failed", err)
    return { ok: false, error: "unavailable" }
  }

  if (
    (booking.status === "confirmed" ||
      booking.status === "awaiting_confirmation") &&
    payment.status === "succeeded"
  ) {
    const sameIntent =
      payment.stripePaymentIntentId === input.paymentIntentId ||
      reservation.stripePaymentIntentId === input.paymentIntentId
    if (sameIntent) {
      await persistIntakeAfterConfirm(booking.id)
      return paidConfirmResult({
        bookingId: booking.id,
        orgId: reservation.orgId,
        alreadyConfirmed: true,
        status:
          booking.status === "awaiting_confirmation"
            ? "awaiting_confirmation"
            : "confirmed",
        approvalDeadlineAt: booking.approvalDeadlineAt,
        contact: confirmContactInWindow(contact, payment.paidAt),
      })
    }
    return { ok: false, error: "payment_mismatch" }
  }

  const metadataReservationId = intent.metadata.reservationId
  const mismatch =
    intent.status !== "succeeded" ||
    metadataReservationId !== input.reservationId ||
    reservation.priceCents == null ||
    !reservation.currency ||
    !amountsMatch(intent, reservation.priceCents, reservation.currency) ||
    Boolean(foreignPayment) ||
    (reservation.stripePaymentIntentId != null &&
      reservation.stripePaymentIntentId !== input.paymentIntentId) ||
    (booking.stripePaymentIntentId != null &&
      booking.stripePaymentIntentId !== input.paymentIntentId) ||
    (reservation.stripeCheckoutSessionId != null &&
      intent.checkout?.checkoutSessionId !==
        reservation.stripeCheckoutSessionId)

  if (mismatch) {
    try {
      await withAudit(
        { orgId: reservation.orgId, actorUserId: input.sessionUserId ?? null },
        async (_tx, ctx) => {
          await ctx.emit({
            entity: "booking_payment",
            action: "rejected",
            entityId: payment.id,
            payload: {
              code: "PAYMENT_MISMATCH",
              paymentIntentId: input.paymentIntentId,
              reservationId: input.reservationId,
              intentStatus: intent.status,
            },
          })
        }
      )
    } catch (err) {
      logError("[bookings/confirm] mismatch audit failed", err)
    }
    return { ok: false, error: "payment_mismatch" }
  }

  let alreadyConfirmed = false
  try {
    await withAudit(
      { orgId: reservation.orgId, actorUserId: input.sessionUserId ?? null },
      async (tx, ctx) => {
        const memberId = booking.memberUserId ?? reservation.userId
        if (memberId) {
          await lockMemberHealthConsentInvariant(tx, memberId)
        }
        const requestApproval =
          booking.requiresApproval === true ||
          reservation.requiresApproval === true
        const flip = await flipPaidBooking(tx, {
          reservationId: reservation.id,
          bookingId: booking.id,
          paymentId: payment.id,
          paymentIntentId: input.paymentIntentId,
          paymentMethodType: intent.paymentMethodType ?? null,
          chargedCents: intent.amount,
          checkout: intent.checkout ?? null,
          requiresApproval: requestApproval,
          startsAt: booking.startsAt,
        })
        if (flip === "payment_mismatch") {
          throw new Error("PAYMENT_MISMATCH")
        }
        if (flip === "already_confirmed") {
          alreadyConfirmed = true
          await ctx.emit({
            entity: "booking",
            action: requestApproval ? "submitted" : "confirmed",
            entityId: booking.id,
            payload: {
              reservationId: reservation.id,
              paymentIntentId: input.paymentIntentId,
              idempotentReplay: true,
            },
          })
          return
        }
        if (requestApproval) {
          await emitBookingNotificationEvent(tx, {
            orgId: reservation.orgId,
            type: "booking.requested",
            bookingId: booking.id,
            startsAt: booking.startsAt,
            occurredAt: new Date(),
          })
          await ctx.emit({
            entity: "booking",
            action: "submitted",
            entityId: booking.id,
            payload: {
              reservationId: reservation.id,
              paymentIntentId: input.paymentIntentId,
              status: "awaiting_confirmation",
            },
          })
          return
        }
        await emitGuestActivationRequired(tx, {
          orgId: reservation.orgId,
          bookingId: booking.id,
          reservationId: reservation.id,
        })
        await ensureSessionRow(tx, {
          id: booking.id,
          orgId: reservation.orgId,
          eventTypeId: booking.eventTypeId,
          expertProfileId: booking.expertProfileId,
          memberUserId: memberId,
          startsAt: booking.startsAt,
          endsAt: booking.endsAt,
          sessionMode: booking.sessionMode,
        })
        await emitBookingNotificationEvent(tx, {
          orgId: reservation.orgId,
          type: "booking.confirmed",
          bookingId: booking.id,
          startsAt: booking.startsAt,
          occurredAt: new Date(),
        })
        await ctx.emit({
          entity: "booking",
          action: "confirmed",
          entityId: booking.id,
          payload: {
            reservationId: reservation.id,
            paymentIntentId: input.paymentIntentId,
          },
        })
      }
    )
  } catch (err) {
    if (isUniqueViolation(err)) {
      const raced = await loadConfirmTarget(
        input.reservationId,
        input.paymentIntentId
      )
      if (
        raced?.booking.status === "confirmed" ||
        raced?.booking.status === "awaiting_confirmation"
      ) {
        await persistIntakeAfterConfirm(raced.booking.id)
        return paidConfirmResult({
          bookingId: raced.booking.id,
          orgId: raced.reservation.orgId,
          alreadyConfirmed: true,
          status:
            raced.booking.status === "awaiting_confirmation"
              ? "awaiting_confirmation"
              : "confirmed",
          approvalDeadlineAt: raced.booking.approvalDeadlineAt,
          contact: confirmContactInWindow(contact, raced.payment.paidAt),
        })
      }
    }
    if (err instanceof Error && err.message === "PAYMENT_MISMATCH") {
      return { ok: false, error: "payment_mismatch" }
    }
    logError("[bookings/confirm] flip failed", err)
    return { ok: false, error: "db_error" }
  }

  await persistIntakeAfterConfirm(booking.id)
  const requestApproval =
    booking.requiresApproval === true || reservation.requiresApproval === true
  return paidConfirmResult({
    bookingId: booking.id,
    orgId: reservation.orgId,
    alreadyConfirmed,
    status: requestApproval ? "awaiting_confirmation" : "confirmed",
    approvalDeadlineAt: requestApproval
      ? (booking.approvalDeadlineAt ??
        resolveApprovalDeadline({
          startsAt: booking.startsAt,
          now: new Date(),
        }))
      : booking.approvalDeadlineAt,
    contact: confirmContactInWindow(contact, payment.paidAt),
  })
}

function paidConfirmResult(input: {
  bookingId: string
  orgId: string
  alreadyConfirmed: boolean
  status: "confirmed" | "awaiting_confirmation"
  approvalDeadlineAt?: Date | null
  contact?: BookingGuestContact
}): Extract<ConfirmBookingPaymentResult, { ok: true }> {
  return {
    ok: true,
    alreadyConfirmed: input.alreadyConfirmed,
    bookingId: input.bookingId,
    orgId: input.orgId,
    status: input.status,
    ...(input.approvalDeadlineAt
      ? { approvalDeadlineAt: input.approvalDeadlineAt.toISOString() }
      : {}),
    ...(input.contact ? { contact: input.contact } : {}),
  }
}

export async function markBookingPaymentFailed(input: {
  paymentIntentId: string
  reservationId?: string
  occurredAt: Date
}): Promise<{ ok: true; bookingId?: string } | { ok: false }> {
  try {
    const loaded = input.reservationId
      ? await loadConfirmTarget(input.reservationId, input.paymentIntentId)
      : await loadByPaymentIntent(input.paymentIntentId)
    if (
      !loaded ||
      loaded.booking.status === "confirmed" ||
      loaded.booking.status === "awaiting_confirmation"
    ) {
      return { ok: true, bookingId: loaded?.booking.id }
    }
    await withAudit(
      { orgId: loaded.reservation.orgId, actorUserId: null },
      async (tx, ctx) => {
        const [booking] = await tx
          .select({
            status: main.bookings.status,
            currency: main.bookings.currency,
          })
          .from(main.bookings)
          .where(eq(main.bookings.id, loaded.booking.id))
          .for("update")
          .limit(1)
        if (
          !booking ||
          booking.status === "confirmed" ||
          booking.status === "awaiting_confirmation"
        ) {
          await ctx.emit({
            entity: "booking_payment",
            action: "failed",
            entityId: loaded.payment.id,
            payload: {
              paymentIntentId: input.paymentIntentId,
              skipped: true,
              reason: "already_confirmed",
            },
          })
          return
        }

        const [updated] = await tx
          .update(main.bookingPayments)
          .set({ status: "failed" })
          .where(
            and(
              eq(main.bookingPayments.id, loaded.payment.id),
              inArray(main.bookingPayments.status, [
                "intent_pending",
                "requires_payment",
              ]),
              or(
                isNull(main.bookingPayments.stripePaymentIntentId),
                eq(
                  main.bookingPayments.stripePaymentIntentId,
                  input.paymentIntentId
                )
              )
            )
          )
          .returning({
            id: main.bookingPayments.id,
            amountCents: main.bookingPayments.amountCents,
          })
        if (!updated) {
          await ctx.emit({
            entity: "booking_payment",
            action: "failed",
            entityId: loaded.payment.id,
            payload: {
              paymentIntentId: input.paymentIntentId,
              skipped: true,
              reason: "not_pre_success",
            },
          })
          return
        }

        await ctx.emit({
          entity: "booking_payment",
          action: "failed",
          entityId: updated.id,
          payload: { paymentIntentId: input.paymentIntentId },
        })
        await emitPaymentFailedEvent(tx, {
          orgId: loaded.reservation.orgId,
          paymentId: updated.id,
          bookingId: loaded.booking.id,
          amountCents: updated.amountCents,
          currency: booking.currency,
          occurredAt: input.occurredAt,
        })
      }
    )
    return { ok: true, bookingId: loaded.booking.id }
  } catch (err) {
    logError("[bookings/confirm] payment_failed mark failed", err)
    return { ok: false }
  }
}

export async function emitGuestActivationRequired(
  tx: Tx,
  input: {
    orgId: string
    bookingId: string
    reservationId: string
  }
) {
  domainEventWritten()
  const inserted = await tx
    .insert(main.domainEventsOutbox)
    .values({
      orgId: input.orgId,
      type: "booking.guest_activation_required",
      payload: {
        bookingId: input.bookingId,
        reservationId: input.reservationId,
        hasGuest: true,
      },
      idempotencyKey: `booking:${input.bookingId}:guest-activation`,
    })
    .onConflictDoNothing({
      target: main.domainEventsOutbox.idempotencyKey,
    })
    .returning({ id: main.domainEventsOutbox.id })

  const eventId =
    inserted[0]?.id ??
    (
      await tx
        .select({ id: main.domainEventsOutbox.id })
        .from(main.domainEventsOutbox)
        .where(
          eq(
            main.domainEventsOutbox.idempotencyKey,
            `booking:${input.bookingId}:guest-activation`
          )
        )
        .limit(1)
    )[0]?.id
  if (!eventId) return

  await tx
    .insert(main.domainEventDeliveries)
    .values({
      orgId: input.orgId,
      eventId,
      subscriberId: "guest-activation",
      status: "pending",
    })
    .onConflictDoNothing()
}

async function flipPaidBooking(
  tx: Tx,
  input: {
    reservationId: string
    bookingId: string
    paymentId: string
    paymentIntentId: string
    paymentMethodType: string | null
    chargedCents: number
    checkout: BookingCheckoutConfirmSnapshot | null
    requiresApproval: boolean
    startsAt: Date
  }
): Promise<"confirmed" | "already_confirmed" | "payment_mismatch"> {
  const now = new Date()
  const [booking] = await tx
    .select({
      status: main.bookings.status,
      stripePaymentIntentId: main.bookings.stripePaymentIntentId,
    })
    .from(main.bookings)
    .where(eq(main.bookings.id, input.bookingId))
    .for("update")
    .limit(1)
  if (!booking) {
    throw new Error("flipPaidBooking: booking not found")
  }
  const [payment] = await tx
    .select({
      status: main.bookingPayments.status,
      stripePaymentIntentId: main.bookingPayments.stripePaymentIntentId,
    })
    .from(main.bookingPayments)
    .where(eq(main.bookingPayments.id, input.paymentId))
    .for("update")
    .limit(1)
  if (!payment) {
    throw new Error("flipPaidBooking: payment not found")
  }
  if (
    booking.status === "confirmed" ||
    booking.status === "awaiting_confirmation"
  ) {
    const sameIntent =
      booking.stripePaymentIntentId === input.paymentIntentId ||
      payment.stripePaymentIntentId === input.paymentIntentId
    return sameIntent ? "already_confirmed" : "payment_mismatch"
  }
  const approvalDeadlineAt = input.requiresApproval
    ? resolveApprovalDeadline({ startsAt: input.startsAt, now })
    : null
  await tx
    .update(main.bookings)
    .set({
      status: input.requiresApproval ? "awaiting_confirmation" : "confirmed",
      confirmedAt: input.requiresApproval ? null : now,
      stripePaymentIntentId: input.paymentIntentId,
      requiresApproval: input.requiresApproval,
      approvalDeadlineAt,
      ...(input.checkout
        ? {
            ...(input.checkout.taxId
              ? { buyerTaxId: input.checkout.taxId }
              : {}),
            ...(input.checkout.businessName
              ? { buyerBusinessName: input.checkout.businessName.slice(0, 200) }
              : {}),
            ...(input.checkout.billingAddress
              ? { billingAddress: input.checkout.billingAddress }
              : {}),
            ...(input.checkout.customerId
              ? { stripeCustomerId: input.checkout.customerId }
              : {}),
          }
        : {}),
    })
    .where(eq(main.bookings.id, input.bookingId))
  await tx
    .update(main.bookingPayments)
    .set({
      status: "succeeded",
      stripePaymentIntentId: input.paymentIntentId,
      paymentMethodType: input.paymentMethodType,
      paidAt: now,
      // What the member actually paid; refunds are bounded by it. The
      // expert's share stays on the list price (amount + discount).
      amountCents: input.chargedCents,
      ...(input.checkout
        ? {
            discountCents: input.checkout.discountCents,
            stripePromotionCodeId: input.checkout.promotionCodeId,
            stripeCheckoutSessionId: input.checkout.checkoutSessionId,
          }
        : {}),
    })
    .where(eq(main.bookingPayments.id, input.paymentId))
  await tx
    .update(main.slotReservations)
    .set({
      status: "converted",
      bookingId: input.bookingId,
      stripePaymentIntentId: input.paymentIntentId,
    })
    .where(eq(main.slotReservations.id, input.reservationId))
  return "confirmed"
}

async function loadConfirmTarget(
  reservationId: string,
  paymentIntentId: string
) {
  return withPlatformAdminContext(async (tx) => {
    const [reservation] = await tx
      .select()
      .from(main.slotReservations)
      .where(eq(main.slotReservations.id, reservationId))
      .limit(1)
    if (!reservation) return null

    const [booking] = await tx
      .select()
      .from(main.bookings)
      .where(
        and(
          eq(main.bookings.orgId, reservation.orgId),
          eq(main.bookings.reservationId, reservation.id)
        )
      )
      .limit(1)
    if (!booking) return null

    const [payment] = await tx
      .select()
      .from(main.bookingPayments)
      .where(
        and(
          eq(main.bookingPayments.orgId, reservation.orgId),
          eq(main.bookingPayments.bookingId, booking.id)
        )
      )
      .limit(1)
    if (!payment) return null

    const [foreignPayment] = await tx
      .select({ id: main.bookingPayments.id })
      .from(main.bookingPayments)
      .where(
        and(
          eq(main.bookingPayments.stripePaymentIntentId, paymentIntentId),
          ne(main.bookingPayments.bookingId, booking.id)
        )
      )
      .limit(1)

    const rawLinkId =
      typeof reservation.funnel?.bookingLinkId === "string" &&
      BOOKING_LINK_ID_RE.test(reservation.funnel.bookingLinkId)
        ? reservation.funnel.bookingLinkId
        : null
    let linkRevoked = false
    if (rawLinkId) {
      const [link] = await tx
        .select({ revokedAt: main.bookingLinks.revokedAt })
        .from(main.bookingLinks)
        .where(
          and(
            eq(main.bookingLinks.id, rawLinkId),
            eq(main.bookingLinks.orgId, reservation.orgId)
          )
        )
        .limit(1)
      linkRevoked = Boolean(link?.revokedAt)
    }

    return { reservation, booking, payment, foreignPayment, linkRevoked }
  })
}

async function loadByPaymentIntent(paymentIntentId: string) {
  return withPlatformAdminContext(async (tx) => {
    const [row] = await tx
      .select()
      .from(main.bookingPayments)
      .innerJoin(
        main.bookings,
        eq(main.bookings.id, main.bookingPayments.bookingId)
      )
      .innerJoin(
        main.slotReservations,
        eq(main.slotReservations.id, main.bookings.reservationId)
      )
      .where(eq(main.bookingPayments.stripePaymentIntentId, paymentIntentId))
      .limit(1)
    if (!row) return null
    return {
      payment: row.booking_payments,
      booking: row.bookings,
      reservation: row.slot_reservations,
      foreignPayment: null,
      linkRevoked: false,
    }
  })
}
