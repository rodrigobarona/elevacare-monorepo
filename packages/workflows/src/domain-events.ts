import { and, eq, inArray, notInArray, sql } from "drizzle-orm"
import {
  CLOSED_GATE_INVOICE_EVENT_TYPES,
  CLOSED_GATE_INVOICE_SUBSCRIBERS,
  SEND_NOTIFICATION_SUBSCRIBER,
  type ClosedGateInvoicePayload,
} from "@eleva/accounting/platform-fee-events"
import {
  PAYMENT_PAYOUT_NOTIFICATION_EVENT_TYPES,
  type PaymentPayoutNotificationPayload,
} from "@eleva/billing/notification-events"
import {
  CLINIC_DECISION_EVENT_TYPES,
  domainEventWritten,
  main,
  PARTNER_DECISION_EVENT_TYPES,
  TEAM_MEMBERSHIP_EVENT_TYPES,
  withPlatformAdminContext,
  type ClinicDecisionPayload,
  type PartnerDecisionPayload,
  type TeamMembershipPayload,
  type Tx,
} from "@eleva/db"
import {
  BOOKING_NOTIFICATION_EVENT_TYPES,
  PAYMENT_FAILED_EVENT_TYPE,
  REFUND_SUCCEEDED_EVENT_TYPE,
  type BookingNotificationPayload,
  type PaymentFailedPayload,
  type RefundSucceededPayload,
} from "@eleva/scheduling"

export const DOMAIN_EVENT_TYPES = [
  "booking.guest_activation_required",
  ...BOOKING_NOTIFICATION_EVENT_TYPES,
  PAYMENT_FAILED_EVENT_TYPE,
  REFUND_SUCCEEDED_EVENT_TYPE,
  ...PAYMENT_PAYOUT_NOTIFICATION_EVENT_TYPES,
  ...CLOSED_GATE_INVOICE_EVENT_TYPES,
  ...PARTNER_DECISION_EVENT_TYPES,
  ...CLINIC_DECISION_EVENT_TYPES,
  ...TEAM_MEMBERSHIP_EVENT_TYPES,
] as const

export type DomainEventType = (typeof DOMAIN_EVENT_TYPES)[number]

export type GuestActivationPayload = {
  bookingId: string
  reservationId: string
}

export type DomainEvent =
  | {
      type: "booking.guest_activation_required"
      orgId: string
      idempotencyKey: string
      payload: GuestActivationPayload
    }
  | {
      type: (typeof BOOKING_NOTIFICATION_EVENT_TYPES)[number]
      orgId: string
      idempotencyKey: string
      payload: BookingNotificationPayload
    }
  | {
      type: typeof PAYMENT_FAILED_EVENT_TYPE
      orgId: string
      idempotencyKey: string
      payload: PaymentFailedPayload
    }
  | {
      type: typeof REFUND_SUCCEEDED_EVENT_TYPE
      orgId: string
      idempotencyKey: string
      payload: RefundSucceededPayload
    }
  | {
      type: (typeof PAYMENT_PAYOUT_NOTIFICATION_EVENT_TYPES)[number]
      orgId: string
      idempotencyKey: string
      payload: PaymentPayoutNotificationPayload
    }
  | {
      type: (typeof CLOSED_GATE_INVOICE_EVENT_TYPES)[number]
      orgId: string
      idempotencyKey: string
      payload: ClosedGateInvoicePayload
    }
  | {
      type: (typeof PARTNER_DECISION_EVENT_TYPES)[number]
      orgId: string
      idempotencyKey: string
      payload: PartnerDecisionPayload
    }
  | {
      type: (typeof CLINIC_DECISION_EVENT_TYPES)[number]
      orgId: string
      idempotencyKey: string
      payload: ClinicDecisionPayload
    }
  | {
      type: (typeof TEAM_MEMBERSHIP_EVENT_TYPES)[number]
      orgId: string
      idempotencyKey: string
      payload: TeamMembershipPayload
    }

const BOOKING_NOTIFICATION_SUBSCRIBERS = {
  "booking.confirmed": [SEND_NOTIFICATION_SUBSCRIBER],
  "booking.cancelled": [SEND_NOTIFICATION_SUBSCRIBER],
  "booking.rescheduled": [SEND_NOTIFICATION_SUBSCRIBER],
  "booking.requested": [SEND_NOTIFICATION_SUBSCRIBER],
  "booking.request_accepted": [SEND_NOTIFICATION_SUBSCRIBER],
  "booking.request_declined": [SEND_NOTIFICATION_SUBSCRIBER],
  "booking.request_expired": [SEND_NOTIFICATION_SUBSCRIBER],
} as const

const PAYMENT_PAYOUT_NOTIFICATION_SUBSCRIBERS = {
  "payment.failed": [SEND_NOTIFICATION_SUBSCRIBER],
  "payment.receipt": [SEND_NOTIFICATION_SUBSCRIBER],
  "payout.paid": [SEND_NOTIFICATION_SUBSCRIBER],
  "payout.approval_required": [SEND_NOTIFICATION_SUBSCRIBER],
} as const

export const DEFAULT_SUBSCRIBERS: Record<DomainEventType, readonly string[]> = {
  "booking.guest_activation_required": ["guest-activation"],
  ...BOOKING_NOTIFICATION_SUBSCRIBERS,
  ...PAYMENT_PAYOUT_NOTIFICATION_SUBSCRIBERS,
  "refund.succeeded": ["ensure-session-room"],
  "invoice.blocked": CLOSED_GATE_INVOICE_SUBSCRIBERS,
  "invoice.skipped": CLOSED_GATE_INVOICE_SUBSCRIBERS,
  "invoice.pending": CLOSED_GATE_INVOICE_SUBSCRIBERS,
  "partner.approved": [SEND_NOTIFICATION_SUBSCRIBER],
  "partner.needs_changes": [SEND_NOTIFICATION_SUBSCRIBER],
  "partner.rejected": [SEND_NOTIFICATION_SUBSCRIBER],
  "clinic.verified": [SEND_NOTIFICATION_SUBSCRIBER],
  "clinic.needs_changes": [SEND_NOTIFICATION_SUBSCRIBER],
  "clinic.rejected": [SEND_NOTIFICATION_SUBSCRIBER],
  "clinic.member_joined": [SEND_NOTIFICATION_SUBSCRIBER],
  "clinic.member_left": [SEND_NOTIFICATION_SUBSCRIBER],
  "clinic.member_removed": [SEND_NOTIFICATION_SUBSCRIBER],
}

export const OBSERVATIONAL_SUBSCRIBERS = ["logger"] as const

export type DomainEventSubscriber = (event: {
  id: string
  type: DomainEventType
  orgId: string
  payload: Record<string, unknown>
}) => Promise<void>

export function claimSkipSubscriberIds(
  subscribers: Record<string, DomainEventSubscriber>
): string[] {
  const skipped: string[] = [...OBSERVATIONAL_SUBSCRIBERS]
  if (!subscribers[SEND_NOTIFICATION_SUBSCRIBER]) {
    skipped.push(SEND_NOTIFICATION_SUBSCRIBER)
  }
  return skipped
}

const MAX_ATTEMPTS = 10
const STALE_PROCESSING_MS = 10 * 60 * 1000

export async function emitDomainEvent(
  tx: Tx,
  event: DomainEvent,
  subscribers: readonly string[] = DEFAULT_SUBSCRIBERS[event.type]
): Promise<{ eventId: string; created: boolean }> {
  domainEventWritten()
  const inserted = await tx
    .insert(main.domainEventsOutbox)
    .values({
      orgId: event.orgId,
      type: event.type,
      payload: event.payload,
      idempotencyKey: event.idempotencyKey,
    })
    .onConflictDoNothing({
      target: main.domainEventsOutbox.idempotencyKey,
    })
    .returning({ id: main.domainEventsOutbox.id })

  let eventId = inserted[0]?.id
  const created = Boolean(eventId)
  if (!eventId) {
    const [existing] = await tx
      .select({ id: main.domainEventsOutbox.id })
      .from(main.domainEventsOutbox)
      .where(eq(main.domainEventsOutbox.idempotencyKey, event.idempotencyKey))
      .limit(1)
    if (!existing) {
      throw new Error("emitDomainEvent: conflict without existing row")
    }
    eventId = existing.id
  }

  for (const subscriberId of subscribers) {
    await tx
      .insert(main.domainEventDeliveries)
      .values({
        orgId: event.orgId,
        eventId,
        subscriberId,
        status: "pending",
      })
      .onConflictDoNothing()
  }

  return { eventId, created }
}

export type PublishDomainEventsResult = {
  claimed: number
  succeeded: number
  failed: number
  dead: number
}

type ClaimedDelivery = {
  id: string
  eventId: string
  subscriberId: string
  attempts: number
  orgId: string
  type: string
  payload: Record<string, unknown>
}

export async function publishPendingDomainEvents(input: {
  subscribers: Record<string, DomainEventSubscriber>
  batchSize?: number
  maxAttempts?: number
}): Promise<PublishDomainEventsResult> {
  const batchSize = input.batchSize ?? 25
  const maxAttempts = input.maxAttempts ?? MAX_ATTEMPTS
  const subscribers = input.subscribers
  const skipSubscriberIds = claimSkipSubscriberIds(subscribers)

  const deliveries = await claimPendingDeliveries(
    batchSize,
    maxAttempts,
    skipSubscriberIds
  )
  const result: PublishDomainEventsResult = {
    claimed: deliveries.length,
    succeeded: 0,
    failed: 0,
    dead: 0,
  }
  if (deliveries.length === 0) return result

  const touchedEventIds = new Set<string>()
  for (const delivery of deliveries) {
    touchedEventIds.add(delivery.eventId)
    const run = subscribers[delivery.subscriberId]
    try {
      if (!run) {
        throw new Error(`unknown subscriber: ${delivery.subscriberId}`)
      }
      await run({
        id: delivery.eventId,
        type: delivery.type as DomainEventType,
        orgId: delivery.orgId,
        payload: delivery.payload,
      })
      await markDeliverySucceeded(delivery.id)
      result.succeeded += 1
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.error("[domain-events] subscriber failed", {
        subscriberId: delivery.subscriberId,
        eventId: delivery.eventId,
        message,
      })
      const dead = delivery.attempts >= maxAttempts || isPermanentFailure(err)
      await markDeliveryFailed(delivery.id, message, dead)
      if (dead) result.dead += 1
      else result.failed += 1
    }
  }

  for (const eventId of touchedEventIds) {
    await markEventPublishedIfComplete(eventId)
  }

  return result
}

async function claimPendingDeliveries(
  batchSize: number,
  maxAttempts: number,
  skipSubscriberIds: string[]
): Promise<ClaimedDelivery[]> {
  const skipList = sql.join(
    skipSubscriberIds.map((id) => sql`${id}`),
    sql`, `
  )
  return withPlatformAdminContext(async (tx) => {
    const claimed = await tx.execute(sql<{ id: string }>`
      UPDATE domain_event_deliveries AS d
      SET
        status = 'processing',
        claimed_at = now(),
        attempts = d.attempts + 1
      WHERE d.id IN (
        SELECT c.id
        FROM domain_event_deliveries AS c
        WHERE (
          c.status = 'pending'
          OR (
            c.status = 'failed'
            AND c.claimed_at < now() - make_interval(secs => least(c.attempts * 60, 3600))
          )
          OR (
            c.status = 'processing'
            AND c.claimed_at < now() - make_interval(secs => ${STALE_PROCESSING_MS / 1000})
          )
        )
          AND c.attempts < ${maxAttempts}
          AND c.subscriber_id NOT IN (${skipList})
        ORDER BY c.id
        LIMIT ${batchSize}
        FOR UPDATE SKIP LOCKED
      )
      RETURNING d.id
    `)

    const claimedIds = executeRowIds(claimed)
    if (claimedIds.length === 0) return []

    return tx
      .select({
        id: main.domainEventDeliveries.id,
        eventId: main.domainEventDeliveries.eventId,
        subscriberId: main.domainEventDeliveries.subscriberId,
        attempts: main.domainEventDeliveries.attempts,
        orgId: main.domainEventDeliveries.orgId,
        type: main.domainEventsOutbox.type,
        payload: main.domainEventsOutbox.payload,
      })
      .from(main.domainEventDeliveries)
      .innerJoin(
        main.domainEventsOutbox,
        eq(main.domainEventsOutbox.id, main.domainEventDeliveries.eventId)
      )
      .where(inArray(main.domainEventDeliveries.id, claimedIds))
  })
}

async function markDeliverySucceeded(deliveryId: string) {
  await withPlatformAdminContext(async (tx) => {
    await tx
      .update(main.domainEventDeliveries)
      .set({
        status: "succeeded",
        completedAt: new Date(),
        lastError: null,
      })
      .where(eq(main.domainEventDeliveries.id, deliveryId))
  })
}

async function markDeliveryFailed(
  deliveryId: string,
  message: string,
  dead: boolean
) {
  await withPlatformAdminContext(async (tx) => {
    await tx
      .update(main.domainEventDeliveries)
      .set({
        status: dead ? "dead" : "failed",
        lastError: message.slice(0, 2000),
        completedAt: dead ? new Date() : null,
      })
      .where(eq(main.domainEventDeliveries.id, deliveryId))
  })
}

async function markEventPublishedIfComplete(eventId: string) {
  await withPlatformAdminContext(async (tx) => {
    const observational = [...OBSERVATIONAL_SUBSCRIBERS]
    const [real] = await tx
      .select({ id: main.domainEventDeliveries.id })
      .from(main.domainEventDeliveries)
      .where(
        and(
          eq(main.domainEventDeliveries.eventId, eventId),
          notInArray(main.domainEventDeliveries.subscriberId, observational)
        )
      )
      .limit(1)
    if (!real) return

    const [open] = await tx
      .select({ id: main.domainEventDeliveries.id })
      .from(main.domainEventDeliveries)
      .where(
        and(
          eq(main.domainEventDeliveries.eventId, eventId),
          inArray(main.domainEventDeliveries.status, [
            "pending",
            "processing",
            "failed",
          ]),
          notInArray(main.domainEventDeliveries.subscriberId, observational)
        )
      )
      .limit(1)
    if (!open) {
      await tx
        .update(main.domainEventsOutbox)
        .set({ publishedAt: new Date() })
        .where(eq(main.domainEventsOutbox.id, eventId))
    }
  })
}

function executeRowIds(result: unknown): string[] {
  const rows = Array.isArray(result)
    ? result
    : result && typeof result === "object" && "rows" in result
      ? (result as { rows: unknown }).rows
      : []
  if (!Array.isArray(rows)) return []
  return rows.flatMap((row) => {
    if (row && typeof row === "object" && "id" in row) {
      const id = (row as { id: unknown }).id
      return typeof id === "string" ? [id] : []
    }
    return []
  })
}

/**
 * A subscriber error flagged `permanent` (directly, through `cause`, or
 * inside an AggregateError) cannot succeed on retry: dead-letter it now.
 */
export function isPermanentFailure(err: unknown, depth = 0): boolean {
  if (!err || typeof err !== "object" || depth > 5) return false
  if ((err as { permanent?: unknown }).permanent === true) return true
  if (err instanceof AggregateError) {
    return (
      err.errors.length > 0 &&
      err.errors.every((inner) => isPermanentFailure(inner, depth + 1))
    )
  }
  return isPermanentFailure((err as { cause?: unknown }).cause, depth + 1)
}
