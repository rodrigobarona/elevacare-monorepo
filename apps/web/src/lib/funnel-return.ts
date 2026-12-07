const STORAGE_KEY = "bookingFunnel:v1"
const REDIRECT_KEY = "bookingFunnel:redirect"

/**
 * What survives a redirect-based payment (MB WAY, iDEAL, 3DS pages) in
 * `sessionStorage`: the minimum to resume. No contact details and no Stripe
 * client secret are kept. `/bookings/confirm` returns the guest's contact on
 * the way back, and `/payments/checkout-session` hands back the open
 * session's client secret if she has to pay again. The reservation token
 * stays: it is the hold's capability, the only credential those endpoints
 * accept for a guest, and it dies with the hold.
 */
export type FunnelReturnSnapshot = {
  reservation: {
    reservationId: string
    reservationToken: string
    expiresAt: string
    requiresApproval?: boolean
  }
  payment: {
    checkoutSessionId: string
    bookingId: string
    publishableKey: string
  }
  slot: {
    start: string
    end: string
    startLocal: string
    endLocal: string
  }
  modeId: string
  timeZone: string
  country: string
  language: string
  /** Booking promotion code attached to `payment`'s session, if any. */
  promoCode?: string | null
}

/** Keep only the allowed fields, whatever the caller (or old storage) had. */
export function pickFunnelReturn(
  snapshot: FunnelReturnSnapshot
): FunnelReturnSnapshot {
  const { reservation, payment, slot } = snapshot
  return {
    reservation: {
      reservationId: reservation.reservationId,
      reservationToken: reservation.reservationToken,
      expiresAt: reservation.expiresAt,
      ...(typeof reservation.requiresApproval === "boolean"
        ? { requiresApproval: reservation.requiresApproval }
        : {}),
    },
    payment: {
      checkoutSessionId: payment.checkoutSessionId,
      bookingId: payment.bookingId,
      publishableKey: payment.publishableKey,
    },
    slot: {
      start: slot.start,
      end: slot.end,
      startLocal: slot.startLocal,
      endLocal: slot.endLocal,
    },
    modeId: snapshot.modeId,
    timeZone: snapshot.timeZone,
    country: snapshot.country,
    language: snapshot.language,
    ...(snapshot.promoCode !== undefined
      ? { promoCode: snapshot.promoCode }
      : {}),
  }
}

export type FunnelRedirectStatus = "succeeded" | "processing" | "failed"

export type FunnelRedirect = {
  status: FunnelRedirectStatus
  checkoutSessionId: string | null
}

type RestoreMemo = {
  status: FunnelRedirectStatus
  checkoutSessionId: string
  snapshot: FunnelReturnSnapshot
}

/** Query param Stripe fills from the `{CHECKOUT_SESSION_ID}` template. */
export const CHECKOUT_SESSION_PARAM = "checkout_session_id"

let restoreMemo: RestoreMemo | null = null
const confirmLocks = new Set<string>()

function parseRedirectStatusValue(
  value: string | null
): FunnelRedirectStatus | null {
  if (value === "succeeded" || value === "processing" || value === "failed") {
    return value
  }
  // Stripe's failed-payment return uses requires_payment_method, not failed.
  return value === "requires_payment_method" ? "failed" : null
}

/**
 * A redirect-based payment method returns to the funnel with the session id.
 * Stripe adds no reliable status for Checkout Sessions, so a return means
 * "try to confirm": `/bookings/confirm` answers paid, pending or failed.
 */
export function parseRedirect(search: string): FunnelRedirect | null {
  const query = search.startsWith("?") ? search.slice(1) : search
  const params = new URLSearchParams(query)
  const checkoutSessionId = params.get(CHECKOUT_SESSION_PARAM)
  if (!checkoutSessionId || !checkoutSessionId.startsWith("cs_")) return null
  const status =
    parseRedirectStatusValue(params.get("redirect_status")) ?? "succeeded"
  return { status, checkoutSessionId }
}

export function parseRedirectStatus(
  search: string
): FunnelRedirectStatus | null {
  return parseRedirect(search)?.status ?? null
}

function readStoredRedirect(): FunnelRedirect | null {
  try {
    const stored = sessionStorage.getItem(REDIRECT_KEY)
    if (!stored) return null
    const storedStatus = parseRedirectStatusValue(stored)
    if (storedStatus) {
      return { status: storedStatus, checkoutSessionId: null }
    }
    const parsed = JSON.parse(stored) as Partial<FunnelRedirect>
    const status = parseRedirectStatusValue(parsed.status ?? null)
    if (!status) return null
    return {
      status,
      checkoutSessionId: parsed.checkoutSessionId ?? null,
    }
  } catch {
    return null
  }
}

function persistRedirect(redirect: FunnelRedirect): void {
  try {
    sessionStorage.setItem(REDIRECT_KEY, JSON.stringify(redirect))
  } catch {
    // ignore
  }
}

/** Persist Stripe's redirect so a later client rewrite cannot drop it. */
export function captureRedirect(
  search = typeof window === "undefined" ? "" : window.location.search
): FunnelRedirect | null {
  const fromHash =
    typeof window === "undefined"
      ? null
      : parseRedirect(window.location.hash.replace(/^#/, "?"))
  const fromSearch = parseRedirect(search)
  const stored = readStoredRedirect()
  const redirect = fromSearch ?? fromHash ?? stored
  if (!redirect) return null
  persistRedirect(redirect)
  return redirect
}

export function captureRedirectStatus(
  search = typeof window === "undefined" ? "" : window.location.search
): FunnelRedirectStatus | null {
  return captureRedirect(search)?.status ?? null
}

export function confirmLockKey(
  reservationId: string,
  checkoutSessionId: string
): string {
  return `${reservationId}:${checkoutSessionId}`
}

export function tryAcquireConfirmLock(key: string): boolean {
  if (confirmLocks.has(key)) return false
  confirmLocks.add(key)
  return true
}

export function releaseConfirmLock(key: string): void {
  confirmLocks.delete(key)
}

function snapshotMatchesSession(
  snapshot: FunnelReturnSnapshot,
  checkoutSessionId: string | null
): checkoutSessionId is string {
  return (
    Boolean(checkoutSessionId) &&
    snapshot.payment.checkoutSessionId === checkoutSessionId
  )
}

/**
 * Resolve Stripe return + funnel snapshot. Module memo survives React Strict
 * Mode remounts that would otherwise clear sessionStorage mid-restore.
 */
export function takeFunnelRestore(
  search = typeof window === "undefined" ? "" : window.location.search
): RestoreMemo | null {
  const redirect = captureRedirect(search)
  const source = redirect ?? restoreMemo
  if (!source) return null
  const { status, checkoutSessionId } = source
  const snapshot =
    loadFunnelReturn({
      allowExpired: status === "succeeded" || status === "processing",
    }) ?? restoreMemo?.snapshot
  if (!snapshot || !snapshotMatchesSession(snapshot, checkoutSessionId)) {
    return null
  }
  restoreMemo = { status, checkoutSessionId, snapshot }
  return restoreMemo
}

/** Points the stored snapshot at a replacement session (promo code change). */
export function updateFunnelReturnPayment(
  payment: FunnelReturnSnapshot["payment"],
  promoCode: string | null
): void {
  const current = loadFunnelReturn()
  if (!current) return
  saveFunnelReturn({ ...current, payment, promoCode })
}

export function saveFunnelReturn(snapshot: FunnelReturnSnapshot): void {
  restoreMemo = null
  try {
    sessionStorage.removeItem(STORAGE_KEY)
    sessionStorage.removeItem(REDIRECT_KEY)
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(pickFunnelReturn(snapshot))
    )
  } catch {
    // Private mode or quota — redirect restore will simply fail closed.
  }
}

/** Rewrite storage without fields an older build kept. Never throws. */
function rewriteSanitized(raw: string, picked: FunnelReturnSnapshot): void {
  const pickedRaw = JSON.stringify(picked)
  if (pickedRaw === raw) return
  try {
    sessionStorage.setItem(STORAGE_KEY, pickedRaw)
  } catch {
    // Quota or blocked storage: drop the old copy rather than keep it.
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }
}

export function loadFunnelReturn(options?: {
  allowExpired?: boolean
}): FunnelReturnSnapshot | null {
  let raw: string | null
  let parsed: FunnelReturnSnapshot
  try {
    raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    parsed = JSON.parse(raw) as FunnelReturnSnapshot
  } catch {
    return null
  }
  if (
    !parsed?.reservation?.reservationId ||
    !parsed.reservation?.reservationToken ||
    !parsed.payment?.checkoutSessionId ||
    !parsed.payment?.publishableKey ||
    !parsed.slot?.start ||
    !parsed.modeId
  ) {
    // Unusable (or from an older shape): it must not linger either.
    clearFunnelReturn()
    return null
  }
  // Sanitize first, so a snapshot an older build stored (contact details,
  // client secret) is rewritten even when it then turns out to be expired.
  const picked = pickFunnelReturn(parsed)
  rewriteSanitized(raw, picked)
  if (!options?.allowExpired) {
    const expiresAt = Date.parse(picked.reservation.expiresAt)
    if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
      clearFunnelReturn()
      return null
    }
  }
  return picked
}

export function clearFunnelReturn(): void {
  restoreMemo = null
  try {
    sessionStorage.removeItem(STORAGE_KEY)
    sessionStorage.removeItem(REDIRECT_KEY)
  } catch {
    // ignore
  }
}

/** Drop session keys now; drop the remount memo after this turn. */
export function consumeFunnelRestore(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY)
    sessionStorage.removeItem(REDIRECT_KEY)
  } catch {
    // ignore
  }
  queueMicrotask(() => {
    restoreMemo = null
  })
}

export function bookingReturnUrl(href = window.location.href): string {
  const url = new URL(href)
  url.searchParams.delete(CHECKOUT_SESSION_PARAM)
  url.searchParams.delete("redirect_status")
  return url.toString()
}

/**
 * Relative return path for `POST /payments/checkout-session`. The template
 * is appended as a literal string so Stripe can substitute the session id.
 */
export function checkoutReturnPath(href = window.location.href): string {
  const url = new URL(bookingReturnUrl(href))
  const base = `${url.pathname}${url.search}`
  const joiner = url.search ? "&" : "?"
  return `${base}${joiner}${CHECKOUT_SESSION_PARAM}={CHECKOUT_SESSION_ID}`
}
