import type { Tx } from "../context"
import * as main from "../schema/main"

/**
 * Someone joining or leaving a clinic, as a domain event (Phase 11.11). The
 * notification subscriber tells the clinic's owner and admins when someone
 * joins or leaves, and tells a removed person that they were removed.
 */
export const TEAM_MEMBERSHIP_EVENT_TYPES = [
  "clinic.member_joined",
  "clinic.member_left",
  "clinic.member_removed",
] as const

export type TeamMembershipEventType =
  (typeof TEAM_MEMBERSHIP_EVENT_TYPES)[number]

export type TeamMembershipPayload = {
  /** The membership row (gone once the person left or was removed). */
  memberId: string
  /** The person who joined, left or was removed. */
  userId: string
  role: "admin" | "member"
  /** Their services in the clinic taken off its pages with the change. */
  unpublishedServices: number
}

const SEND_NOTIFICATION_SUBSCRIBER = "send-notification"

/**
 * Writes the event and its notification delivery in the membership change's
 * own transaction, so a change is never recorded without its notice queued.
 */
export async function _emitTeamMembershipEvent(
  tx: Tx,
  input: TeamMembershipPayload & {
    orgId: string
    type: TeamMembershipEventType
  }
): Promise<void> {
  const [event] = await tx
    .insert(main.domainEventsOutbox)
    .values({
      orgId: input.orgId,
      type: input.type,
      payload: {
        memberId: input.memberId,
        userId: input.userId,
        role: input.role,
        unpublishedServices: input.unpublishedServices,
      } satisfies TeamMembershipPayload,
      // One membership joins once and ends once.
      idempotencyKey: `${input.type}:${input.memberId}`,
    })
    // A retry after a write that did commit finds the notice already queued.
    .onConflictDoNothing({ target: main.domainEventsOutbox.idempotencyKey })
    .returning({ id: main.domainEventsOutbox.id })
  if (!event) return
  await tx.insert(main.domainEventDeliveries).values({
    orgId: input.orgId,
    eventId: event.id,
    subscriberId: SEND_NOTIFICATION_SUBSCRIBER,
    status: "pending",
  })
}
