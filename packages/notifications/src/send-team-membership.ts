import { and, eq } from "drizzle-orm"
import { z } from "zod"
import { resolveGatewayUrl } from "@eleva/config/env"
import { teamWorkspaceBase } from "@eleva/config/routing"
import {
  auth,
  main,
  TEAM_MEMBERSHIP_EVENT_TYPES,
  withPlatformAdminContext,
  type TeamMembershipEventType,
} from "@eleva/db"
import {
  emailSafeName,
  getEmailTranslations,
  renderTeamMembership,
  teamMembershipCopy,
} from "@eleva/email"
import { sendNotification } from "./send-notification"
import { isOrgOperator, toEmailLocale } from "./send-closed-gate-invoice"

const TEAM_MEMBERSHIP_TYPES = new Set<string>(TEAM_MEMBERSHIP_EVENT_TYPES)

const PayloadSchema = z.object({
  memberId: z.string().uuid(),
  userId: z.string().uuid(),
  role: z.enum(["admin", "member"]),
  unpublishedServices: z.number().int().nonnegative(),
})

export type TeamMembershipEvent = {
  id: string
  type: string
  orgId: string
  payload: Record<string, unknown>
}

type Person = { userId: string; name: string; locale: string | null }

export type MembershipToNotify = {
  orgSlug: string
  clinicName: string
  /** The owner and the admins now, without the person the notice is about. */
  managers: Person[]
  /** The person who joined, left or was removed; null once deleted. */
  member: Person | null
}

type SendDeps = {
  load?: (orgId: string, userId: string) => Promise<MembershipToNotify | null>
  send?: typeof sendNotification
}

export function isTeamMembershipKind(
  type: string
): type is TeamMembershipEventType {
  return TEAM_MEMBERSHIP_TYPES.has(type)
}

/**
 * Tells the people a clinic's team change concerns: its owner and admins
 * when someone joins or leaves (an email and an inbox notice each), and the
 * person removed (an email: they have no inbox in the clinic any more).
 * Each in their own language.
 */
export async function sendTeamMembershipNotification(
  event: TeamMembershipEvent,
  deps: SendDeps = {}
): Promise<void> {
  if (!isTeamMembershipKind(event.type)) {
    throw new Error(`send-notification: unsupported event type ${event.type}`)
  }
  const kind = event.type
  const parsed = PayloadSchema.safeParse(event.payload)
  if (!parsed.success) {
    throw new Error("send-notification: team membership payload is invalid")
  }
  const payload = parsed.data
  const found = await (deps.load ?? loadMembership)(event.orgId, payload.userId)
  if (!found) {
    throw new Error("send-notification: clinic not found for event org")
  }
  const send = deps.send ?? sendNotification
  const gateway = resolveGatewayUrl()

  // The whole address: a notice is read from any workspace, and a link into
  // another one has to leave the page it is on. The removed person has no
  // way into the clinic, so theirs opens Eleva.
  const href =
    kind === "clinic.member_removed"
      ? `${gateway}/dashboard`
      : `${gateway}${teamWorkspaceBase(found.orgSlug)}/members`
  const recipients =
    kind === "clinic.member_removed"
      ? found.member
        ? [found.member]
        : []
      : found.managers
  if (recipients.length === 0) {
    // Nobody to tell (the person was deleted, or the clinic has nobody
    // managing it): worth knowing, never worth a retry.
    console.warn("[notifications] team change has nobody to tell", {
      orgId: event.orgId,
      eventId: event.id,
      kind,
    })
    return
  }

  // Each person is told on their own: one address that fails never keeps
  // the notice from the others. A retry skips those already told.
  const results = await Promise.allSettled(
    recipients.map(async (recipient) => {
      const locale = toEmailLocale(recipient.locale)
      const props = {
        kind,
        href,
        clinicName: found.clinicName,
        memberName: found.member?.name,
        role: payload.role,
        unpublishedServices: payload.unpublishedServices,
      }
      const copy = teamMembershipCopy(getEmailTranslations(locale), props)
      const html = await renderTeamMembership({
        ...props,
        name: recipient.name.trim().split(/\s+/)[0],
        locale,
      })
      const clinicName = emailSafeName(found.clinicName)
      await send({
        kind,
        orgId: event.orgId,
        recipient: { userId: recipient.userId },
        ctx: {
          title: copy.title,
          body: clinicName
            ? `${clinicName}: ${copy.body[0] ?? ""}`
            : (copy.body[0] ?? ""),
          subject: copy.subject,
          html,
          href,
        },
        // One notice per person; a retry of the event never sends it twice.
        idempotencyKey: `team:${event.id}:${recipient.userId}`,
      })
    })
  )
  const failures = results.filter(
    (result): result is PromiseRejectedResult => result.status === "rejected"
  )
  if (failures.length > 0) {
    const reasons = failures
      .map((failure) =>
        failure.reason instanceof Error
          ? failure.reason.message
          : String(failure.reason)
      )
      .join("; ")
      .slice(0, 400)
    throw new AggregateError(
      failures.map((failure) => failure.reason),
      `team membership notification delivery failed for ${failures.length} of ${results.length}: ${reasons}`
    )
  }
}

async function loadMembership(
  orgId: string,
  userId: string
): Promise<MembershipToNotify | null> {
  return withPlatformAdminContext(async (tx) => {
    const [org] = await tx
      .select({
        slug: auth.organization.slug,
        name: auth.organization.name,
        clinicName: main.clinicProfiles.displayName,
      })
      .from(auth.organization)
      .leftJoin(
        main.clinicProfiles,
        eq(main.clinicProfiles.orgId, auth.organization.id)
      )
      .where(
        and(eq(auth.organization.id, orgId), eq(auth.organization.type, "team"))
      )
      .limit(1)
    if (!org) return null
    const members = await tx
      .select({
        userId: auth.member.userId,
        role: auth.member.role,
        name: auth.user.name,
        locale: auth.user.locale,
      })
      .from(auth.member)
      .innerJoin(auth.user, eq(auth.user.id, auth.member.userId))
      .where(eq(auth.member.organizationId, orgId))
      .orderBy(auth.member.createdAt, auth.member.userId)
    const [member] = await tx
      .select({
        userId: auth.user.id,
        name: auth.user.name,
        locale: auth.user.locale,
      })
      .from(auth.user)
      .where(eq(auth.user.id, userId))
      .limit(1)
    return {
      orgSlug: org.slug,
      clinicName: org.clinicName ?? org.name,
      managers: members
        .filter((row) => isOrgOperator(row.role) && row.userId !== userId)
        .map(({ userId: id, name, locale }) => ({ userId: id, name, locale })),
      member: member ?? null,
    }
  })
}
