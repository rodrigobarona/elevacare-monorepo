import {
  and,
  eq,
  exists,
  inArray,
  isNotNull,
  isNull,
  lte,
  not,
  notInArray,
  sql,
} from "drizzle-orm"
import { withAudit, withPlatformAudit } from "@eleva/audit"
import { logError } from "@eleva/observability"
import {
  isActiveBookingExpert,
  main,
  withPlatformAdminContext,
} from "@eleva/db"
import {
  DailyHttpError,
  buildSessionRoomBody,
  dailyClientFromEnv,
  isElevaRoomName,
} from "@eleva/video"

export type SessionParticipantErrorCode =
  | "NOT_ASSIGNED_EXPERT"
  | "SESSION_NOT_ACTIVE"
  | "NOT_FOUND"
  | "ALREADY_PARTICIPANT"

export class SessionParticipantError extends Error {
  override readonly name = "SessionParticipantError"
  constructor(readonly code: SessionParticipantErrorCode) {
    super(code)
  }
}

export type SessionParticipantRole = "delegate" | "supervisor"

export type SessionParticipantDaily = {
  updateSessionRoom: (
    name: string,
    properties: ReturnType<typeof buildSessionRoomBody>["properties"]
  ) => Promise<unknown>
  ejectParticipants: (roomName: string, userIds: string[]) => Promise<void>
}

export type SessionParticipantDeps = {
  daily?: SessionParticipantDaily
}

function daily(deps?: SessionParticipantDeps): SessionParticipantDaily {
  return deps?.daily ?? dailyClientFromEnv()
}

export function isSelfDelegate(
  userId: string,
  expertUserId: string | null,
  memberUserId: string | null
) {
  return userId === expertUserId || userId === memberUserId
}

/**
 * Whether a call to the video service that failed is worth making again:
 * the service said it could not (5xx), said "not now" (408, 429), or
 * said nothing at all (the call timed out or never reached it). A person
 * removed from a session is then still to be put out of the call, and
 * the caller must say so and not answer as if the removal had failed.
 */
export function isRetryableDailyFailure(err: unknown) {
  if (err instanceof DailyHttpError) {
    return err.status >= 500 || err.status === 408 || err.status === 429
  }
  if (!(err instanceof Error)) return false
  return (
    err.name === "TimeoutError" ||
    err.name === "AbortError" ||
    (err instanceof TypeError && /fetch failed|network/i.test(err.message))
  )
}

/**
 * What a failed call to the video service means for trying again:
 * - `away`: it could not answer. Tried again every minute or two for as
 *   long as it takes.
 * - `refused`: it answered that we may not (a changed key, a closed
 *   account). Asking more often will not change that: for a person to
 *   look at, and the six-hourly run.
 * - `unsure`: anything else. Tried again a few times, then with the six-hourly tick: it
 *   may pass, and it must not be tried for ever at a minute's pace.
 */
export function dailyFailureKind(err: unknown): "away" | "refused" | "unsure" {
  if (isRetryableDailyFailure(err)) return "away"
  if (
    err instanceof DailyHttpError &&
    (err.status === 401 || err.status === 403)
  ) {
    return "refused"
  }
  return "unsure"
}

/** Do not shrink a room while a revoked participant is still waiting to eject. */
export function shouldRepairRoomCapacity(pendingEjectCount: number) {
  return pendingEjectCount === 0
}

/**
 * The session, when the actor may manage its participants: the booking's
 * expert while still a member of the booking's org (`isActiveBookingExpert`),
 * so someone removed from a clinic can no longer add or revoke delegates.
 */
async function loadAssignedSession(bookingId: string, actorUserId: string) {
  const row = await withPlatformAdminContext(async (tx) => {
    const [found] = await tx
      .select({
        orgId: main.sessions.orgId,
        status: main.sessions.status,
        startsAt: main.sessions.startsAt,
        endsAt: main.sessions.endsAt,
        dailyRoomName: main.sessions.dailyRoomName,
        expertUserId: main.expertProfiles.userId,
        memberUserId: main.sessions.memberUserId,
        language: main.bookings.language,
      })
      .from(main.sessions)
      .innerJoin(
        main.expertProfiles,
        eq(main.expertProfiles.id, main.sessions.expertProfileId)
      )
      .innerJoin(main.bookings, eq(main.bookings.id, main.sessions.bookingId))
      .where(eq(main.sessions.bookingId, bookingId))
      .limit(1)
    return found ?? null
  })
  if (!row) return null
  if (!(await isActiveBookingExpert(row, actorUserId))) {
    throw new SessionParticipantError("NOT_ASSIGNED_EXPERT")
  }
  if (row.status !== "scheduled" && row.status !== "live") {
    throw new SessionParticipantError("SESSION_NOT_ACTIVE")
  }
  return row
}

export async function countPendingEjects(bookingId: string) {
  return withPlatformAdminContext(async (tx) => {
    const [row] = await tx
      .select({
        count: sql<number>`count(*)::int`,
      })
      .from(main.sessionParticipants)
      .where(
        and(
          eq(main.sessionParticipants.bookingId, bookingId),
          isNotNull(main.sessionParticipants.revokedAt),
          isNull(main.sessionParticipants.ejectedAt)
        )
      )
    return row?.count ?? 0
  })
}

export async function countActiveDelegates(bookingId: string) {
  return withPlatformAdminContext(async (tx) => {
    const [row] = await tx
      .select({
        count: sql<number>`count(*)::int`,
      })
      .from(main.sessionParticipants)
      .where(
        and(
          eq(main.sessionParticipants.bookingId, bookingId),
          isNull(main.sessionParticipants.revokedAt)
        )
      )
    return row?.count ?? 0
  })
}

async function syncRoomCapacity(
  session: {
    bookingId: string
    startsAt: Date
    endsAt: Date
    dailyRoomName: string | null
    language: string | null
  },
  extraParticipants: number,
  deps?: SessionParticipantDeps
) {
  if (!session.dailyRoomName || !isElevaRoomName(session.dailyRoomName)) return
  const lang =
    session.language === "en" ||
    session.language === "es" ||
    session.language === "pt"
      ? session.language
      : "pt"
  const body = buildSessionRoomBody({
    bookingId: session.bookingId,
    startAt: session.startsAt,
    endAt: session.endsAt,
    extraParticipants,
    lang,
  })
  await daily(deps).updateSessionRoom(session.dailyRoomName, body.properties)
}

export type RevokedParticipantDailyResult =
  | { status: "ejectionPending" }
  | { status: "ok"; capacityPending?: true }

/**
 * Eject+ban the revoked user before shrinking max_participants. Shrinking
 * first can leave them occupying the last slot in a live room.
 */
export async function runRevokedParticipantDailyCleanup(
  input: {
    bookingId: string
    dailyRoomName: string | null
    startsAt: Date
    endsAt: Date
    language: string | null
    userId: string
    extraParticipants: number
    otherPendingEjects?: number
  },
  deps?: SessionParticipantDeps,
  persistEjected?: () => Promise<void>
): Promise<RevokedParticipantDailyResult> {
  if (input.dailyRoomName && isElevaRoomName(input.dailyRoomName)) {
    try {
      await daily(deps).ejectParticipants(input.dailyRoomName, [input.userId])
    } catch (err) {
      if (!isRetryableDailyFailure(err)) throw err
      return { status: "ejectionPending" }
    }
  }
  if (persistEjected) {
    try {
      await persistEjected()
    } catch {
      // Daily already ejected. Leave ejectedAt unset so retryPendingEjects
      // persists it, and mark capacity pending via ejectionPending.
      return { status: "ejectionPending" }
    }
  }
  const others =
    input.otherPendingEjects ?? (await countPendingEjects(input.bookingId))
  if (!shouldRepairRoomCapacity(others)) {
    return { status: "ok", capacityPending: true }
  }
  try {
    await syncRoomCapacity(input, input.extraParticipants, deps)
  } catch (err) {
    if (!isRetryableDailyFailure(err)) throw err
    return { status: "ok", capacityPending: true }
  }
  return { status: "ok" }
}

export type AddSessionParticipantResult = {
  id: string
  userId: string
  role: SessionParticipantRole
  capacityPending?: true
}

export async function addSessionParticipant(
  input: {
    bookingId: string
    actorUserId: string
    userId: string
    role: SessionParticipantRole
  },
  deps: SessionParticipantDeps = {}
): Promise<AddSessionParticipantResult> {
  const session = await loadAssignedSession(input.bookingId, input.actorUserId)
  if (!session) throw new SessionParticipantError("NOT_FOUND")
  if (
    isSelfDelegate(input.userId, session.expertUserId, session.memberUserId)
  ) {
    throw new SessionParticipantError("ALREADY_PARTICIPANT")
  }

  const participant = await withAudit(
    { orgId: session.orgId, actorUserId: input.actorUserId },
    async (tx, ctx) => {
      const [existing] = await tx
        .select({
          id: main.sessionParticipants.id,
          revokedAt: main.sessionParticipants.revokedAt,
        })
        .from(main.sessionParticipants)
        .where(
          and(
            eq(main.sessionParticipants.bookingId, input.bookingId),
            eq(main.sessionParticipants.userId, input.userId)
          )
        )
        .limit(1)
      if (existing && !existing.revokedAt) {
        throw new SessionParticipantError("ALREADY_PARTICIPANT")
      }
      const [row] = existing
        ? await tx
            .update(main.sessionParticipants)
            .set({
              role: input.role,
              addedBy: input.actorUserId,
              addedAt: new Date(),
              revokedAt: null,
              ejectedAt: null,
            })
            .where(eq(main.sessionParticipants.id, existing.id))
            .returning({
              id: main.sessionParticipants.id,
              userId: main.sessionParticipants.userId,
              role: main.sessionParticipants.role,
            })
        : await tx
            .insert(main.sessionParticipants)
            .values({
              orgId: session.orgId,
              bookingId: input.bookingId,
              userId: input.userId,
              role: input.role,
              addedBy: input.actorUserId,
            })
            .returning({
              id: main.sessionParticipants.id,
              userId: main.sessionParticipants.userId,
              role: main.sessionParticipants.role,
            })
      if (!row) throw new SessionParticipantError("NOT_FOUND")
      await ctx.emit({
        entity: "session",
        action: "participant_added",
        entityId: input.bookingId,
        payload: { userId: input.userId, role: input.role },
      })
      return row
    }
  )

  const extra = await countActiveDelegates(input.bookingId)
  const syncStartedAt = new Date()
  try {
    await syncRoomCapacity(
      { ...session, bookingId: input.bookingId },
      extra,
      deps
    )
    await clearCapacityPending(input.bookingId, syncStartedAt)
  } catch (err) {
    if (!isRetryableDailyFailure(err)) throw err
    await markCapacityPending(input.bookingId)
    return { ...participant, capacityPending: true }
  }
  return participant
}

export async function removeSessionParticipant(
  input: {
    bookingId: string
    actorUserId: string
    userId: string
  },
  deps: SessionParticipantDeps = {}
): Promise<{ ok: true } | { ejectionPending: true }> {
  const session = await loadAssignedSession(input.bookingId, input.actorUserId)
  if (!session) throw new SessionParticipantError("NOT_FOUND")

  const revoked = await withAudit(
    { orgId: session.orgId, actorUserId: input.actorUserId },
    async (tx, ctx) => {
      const updated = await tx
        .update(main.sessionParticipants)
        .set({ revokedAt: new Date() })
        .where(
          and(
            eq(main.sessionParticipants.bookingId, input.bookingId),
            eq(main.sessionParticipants.userId, input.userId),
            isNull(main.sessionParticipants.revokedAt)
          )
        )
        .returning({ id: main.sessionParticipants.id })
      if (updated.length === 0) throw new SessionParticipantError("NOT_FOUND")
      await ctx.emit({
        entity: "session",
        action: "participant_removed",
        entityId: input.bookingId,
        payload: { userId: input.userId },
      })
      return updated[0]
    }
  )
  if (!revoked) throw new SessionParticipantError("NOT_FOUND")

  const extra = await countActiveDelegates(input.bookingId)
  const cleanupStartedAt = new Date()
  const dailyResult = await runRevokedParticipantDailyCleanup(
    {
      bookingId: input.bookingId,
      dailyRoomName: session.dailyRoomName,
      startsAt: session.startsAt,
      endsAt: session.endsAt,
      language: session.language,
      userId: input.userId,
      extraParticipants: extra,
    },
    deps,
    async () => {
      await withPlatformAudit(
        { orgId: session.orgId, actorUserId: input.actorUserId },
        async (tx, ctx) => {
          await tx
            .update(main.sessionParticipants)
            .set({ ejectedAt: new Date() })
            .where(
              and(
                eq(main.sessionParticipants.bookingId, input.bookingId),
                eq(main.sessionParticipants.userId, input.userId),
                isNotNull(main.sessionParticipants.revokedAt)
              )
            )
          await ctx.emit({
            entity: "session",
            action: "ejected",
            entityId: input.bookingId,
            payload: { userId: input.userId },
          })
        }
      )
    }
  )
  if (dailyResult.status === "ejectionPending") {
    await markCapacityPending(input.bookingId)
    return { ejectionPending: true }
  }

  if (dailyResult.capacityPending) {
    await markCapacityPending(input.bookingId)
  } else {
    await clearCapacityPending(input.bookingId, cleanupStartedAt)
  }
  return { ok: true }
}

async function markCapacityPending(bookingId: string) {
  await withPlatformAdminContext(async (tx) => {
    await tx
      .update(main.sessions)
      .set({ capacityPendingAt: new Date() })
      .where(eq(main.sessions.bookingId, bookingId))
  })
}

async function clearCapacityPending(bookingId: string, notAfter?: Date) {
  await withPlatformAdminContext(async (tx) => {
    await tx
      .update(main.sessions)
      .set({ capacityPendingAt: null })
      .where(
        and(
          eq(main.sessions.bookingId, bookingId),
          notAfter ? lte(main.sessions.capacityPendingAt, notAfter) : undefined
        )
      )
  })
}

async function retryStaleRoomCapacities(
  deps: SessionParticipantDeps,
  limit: number
) {
  await withPlatformAdminContext(async (tx) => {
    await tx
      .update(main.sessions)
      .set({ capacityPendingAt: null })
      .where(
        and(
          isNotNull(main.sessions.capacityPendingAt),
          notInArray(main.sessions.status, ["scheduled", "live"])
        )
      )
  })

  const rooms = await withPlatformAdminContext(async (tx) => {
    return tx
      .select({
        bookingId: main.sessions.bookingId,
        startsAt: main.sessions.startsAt,
        endsAt: main.sessions.endsAt,
        dailyRoomName: main.sessions.dailyRoomName,
        language: main.bookings.language,
      })
      .from(main.sessions)
      .innerJoin(main.bookings, eq(main.bookings.id, main.sessions.bookingId))
      .where(
        and(
          isNotNull(main.sessions.capacityPendingAt),
          inArray(main.sessions.status, ["scheduled", "live"]),
          // Keep the eject-before-capacity rule: shouldRepairRoomCapacity(0).
          not(
            exists(
              tx
                .select({ id: main.sessionParticipants.id })
                .from(main.sessionParticipants)
                .where(
                  and(
                    eq(
                      main.sessionParticipants.bookingId,
                      main.sessions.bookingId
                    ),
                    isNotNull(main.sessionParticipants.revokedAt),
                    isNull(main.sessionParticipants.ejectedAt)
                  )
                )
            )
          )
        )
      )
      .orderBy(main.sessions.capacityPendingAt)
      .limit(limit)
  })

  let repaired = 0
  let pending = 0
  let refused = 0
  let unsure = 0
  for (const session of rooms) {
    if (!session.dailyRoomName) {
      await clearCapacityPending(session.bookingId)
      continue
    }
    const extra = await countActiveDelegates(session.bookingId)
    const syncStartedAt = new Date()
    try {
      await syncRoomCapacity(session, extra, deps)
      await clearCapacityPending(session.bookingId, syncStartedAt)
      repaired += 1
    } catch (err) {
      if (err instanceof DailyHttpError && err.status === 404) {
        await clearCapacityPending(session.bookingId)
        continue
      }
      // As for a removal: away is tried again soon, the rest is said.
      const kind = dailyFailureKind(err)
      if (kind === "away") pending += 1
      else if (kind === "unsure") unsure += 1
      else refused += 1
      if (kind !== "away") {
        logError(`[video-eject-retry] a room's size was not set (${kind})`, err)
      }
    }
  }
  return { scanned: rooms.length, repaired, pending, refused, unsure }
}

/** How many removals one run of the retry takes. A full run means more may wait. */
export const EJECT_RETRY_BATCH_SIZE = 25

export async function retryPendingEjects(
  deps: SessionParticipantDeps = {},
  limit = EJECT_RETRY_BATCH_SIZE
) {
  const pending = await withPlatformAdminContext(async (tx) => {
    return tx
      .select({
        bookingId: main.sessionParticipants.bookingId,
        userId: main.sessionParticipants.userId,
        orgId: main.sessionParticipants.orgId,
        dailyRoomName: main.sessions.dailyRoomName,
      })
      .from(main.sessionParticipants)
      .innerJoin(
        main.sessions,
        eq(main.sessions.bookingId, main.sessionParticipants.bookingId)
      )
      .where(
        and(
          isNotNull(main.sessionParticipants.revokedAt),
          isNull(main.sessionParticipants.ejectedAt)
        )
      )
      .limit(limit)
  })

  let ejected = 0
  let pendingCount = 0
  let refusedCount = 0
  let unsureCount = 0
  for (const row of pending) {
    const stillRevoked = await withPlatformAdminContext(async (tx) => {
      const [current] = await tx
        .select({ revokedAt: main.sessionParticipants.revokedAt })
        .from(main.sessionParticipants)
        .where(
          and(
            eq(main.sessionParticipants.bookingId, row.bookingId),
            eq(main.sessionParticipants.userId, row.userId),
            isNotNull(main.sessionParticipants.revokedAt),
            isNull(main.sessionParticipants.ejectedAt)
          )
        )
        .limit(1)
      return Boolean(current)
    })
    if (!stillRevoked) continue
    if (row.dailyRoomName && isElevaRoomName(row.dailyRoomName)) {
      try {
        await daily(deps).ejectParticipants(row.dailyRoomName, [row.userId])
      } catch (err) {
        // (A room that is gone is not an error here: the client answers
        // as if the person had been put out.)
        const kind = dailyFailureKind(err)
        if (kind === "away") pendingCount += 1
        else if (kind === "unsure") unsureCount += 1
        else refusedCount += 1
        // Anything but "away" is said where a person will see it.
        if (kind !== "away") {
          logError(`[video-eject-retry] not put out of the call (${kind})`, err)
        }
        continue
      }
    }
    await withPlatformAudit(
      { orgId: row.orgId, actorUserId: null },
      async (tx, ctx) => {
        await tx
          .update(main.sessionParticipants)
          .set({ ejectedAt: new Date() })
          .where(
            and(
              eq(main.sessionParticipants.bookingId, row.bookingId),
              eq(main.sessionParticipants.userId, row.userId),
              isNotNull(main.sessionParticipants.revokedAt)
            )
          )
        await ctx.emit({
          entity: "session",
          action: "ejected",
          entityId: row.bookingId,
          payload: { userId: row.userId },
        })
      }
    )
    ejected += 1
  }
  const capacity = await retryStaleRoomCapacities(deps, limit)
  return {
    scanned: pending.length,
    ejected,
    /** Still to do, and worth trying again soon: the service was away. */
    pending: pendingCount,
    /** Still to do, and the service said no: for a person to look at. */
    refused: refusedCount,
    /** Still to do, for a reason not known: worth a few more tries. */
    unsure: unsureCount,
    capacity,
  }
}
