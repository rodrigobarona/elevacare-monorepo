const MODE_ID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export type BookingSelectionQuery = {
  mode?: string | string[]
  start?: string | string[]
}

/**
 * What the profile already answered, carried into the booking funnel: the
 * way to meet, and the time when one was picked ("See times" carries only
 * the way to meet).
 */
export type BookingSelection = {
  modeId: string
  start: string | null
}

function firstString(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? ""
  return value?.trim() ?? ""
}

export function sameSlotInstant(left: string, right: string): boolean {
  if (left === right) return true
  const leftMs = Date.parse(left)
  const rightMs = Date.parse(right)
  return Number.isFinite(leftMs) && leftMs === rightMs
}

/**
 * The selection in a booking URL. Without a valid way to meet there is
 * nothing to carry; an unreadable time is dropped, keeping the way to meet.
 */
export function parseBookingSelection(
  query: BookingSelectionQuery
): BookingSelection | null {
  const modeId = firstString(query.mode)
  const start = firstString(query.start)
  if (!MODE_ID_RE.test(modeId)) return null
  return { modeId, start: Number.isFinite(Date.parse(start)) ? start : null }
}

export function bookingSelectionHref(
  username: string,
  eventSlug: string,
  selection: BookingSelection
): string {
  const params = new URLSearchParams({ mode: selection.modeId })
  if (selection.start) params.set("start", selection.start)
  return `/${username}/${eventSlug}?${params.toString()}`
}
