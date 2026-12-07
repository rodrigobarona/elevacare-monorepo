export type SessionMode = "online" | "in_person" | "phone"

export type UpcomingModeSlots = {
  eventSlug: string
  modeId: string
  mode: SessionMode
  locationLabel: string | null
  starts: string[]
}

export type UpcomingSlot = {
  modeId: string
  mode: SessionMode
  locationLabel: string | null
  start: string
}

const DEFAULT_MAX_SLOTS = 6

/** The order the booking card offers ways to meet in. */
export const SESSION_MODE_ORDER: readonly SessionMode[] = [
  "online",
  "in_person",
  "phone",
]

/**
 * The profile booking card's next times for one service and, when given,
 * one way to meet: open starts merged, soonest first. The card asks how to
 * meet first, so each time shows once; only two places for the same way to
 * meet can share a time, and the card names the place on each.
 */
export function pickServiceSlots(
  modes: readonly UpcomingModeSlots[],
  eventSlug: string,
  way?: SessionMode,
  maxSlots = DEFAULT_MAX_SLOTS
): UpcomingSlot[] {
  return modes
    .filter(
      (mode) =>
        mode.eventSlug === eventSlug && (way == null || mode.mode === way)
    )
    .flatMap((mode) =>
      mode.starts.map((start) => ({
        modeId: mode.modeId,
        mode: mode.mode,
        locationLabel: mode.locationLabel,
        start,
      }))
    )
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
    .slice(0, maxSlots)
}

/** The ways to meet a service offers, in card order. */
export function serviceWays(
  modes: readonly { mode: SessionMode }[]
): SessionMode[] {
  const present = new Set(modes.map((mode) => mode.mode))
  return SESSION_MODE_ORDER.filter((mode) => present.has(mode))
}

/**
 * The option "See times" carries into the booking for one way to meet: its
 * id when the way is offered once, null when several places offer it (the
 * booking then asks which).
 */
export function carriedModeId(
  modes: readonly { id: string; mode: SessionMode }[],
  way: SessionMode
): string | null {
  const matching = modes.filter((mode) => mode.mode === way)
  return matching.length === 1 ? (matching[0]?.id ?? null) : null
}

/** The soonest open time across every service and way to meet. */
export function nextOpenSlot(
  modes: readonly UpcomingModeSlots[]
): UpcomingSlot | null {
  let next: UpcomingSlot | null = null
  for (const mode of modes) {
    for (const start of mode.starts) {
      if (next == null || Date.parse(start) < Date.parse(next.start)) {
        next = {
          modeId: mode.modeId,
          mode: mode.mode,
          locationLabel: mode.locationLabel,
          start,
        }
      }
    }
  }
  return next
}
