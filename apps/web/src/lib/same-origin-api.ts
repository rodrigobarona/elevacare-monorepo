/**
 * Same-origin prefix rewritten to apps/api in `next.config.mjs`. BotID only
 * signs same-origin browser requests, so the funnel must not call
 * api.eleva.care directly when BotID is on.
 */
export const SAME_ORIGIN_API_PREFIX = "/api"

/** Mirrors `resolveSameOriginApiRewrites`: no rewrite exists without an API URL. */
export function isSameOriginApiEnabled(): boolean {
  return (
    process.env.NEXT_PUBLIC_BOTID_SAME_ORIGIN_API === "true" &&
    Boolean(process.env.NEXT_PUBLIC_API_URL)
  )
}

/**
 * Every apps/api route the booking funnel calls that runs
 * `checkBot({ checkLevel: "deepAnalysis", enforceable: true })`. A route
 * missing here is never signed, so under `BOTID_MODE=enforce` every real
 * visitor would be blocked on it.
 */
export const BOTID_FUNNEL_ROUTES = [
  "bookings/reserve",
  "bookings/confirm",
  "bookings/hold/extend",
  "payments/checkout-session",
  "payments/intent",
] as const
