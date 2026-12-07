/**
 * Content-Security-Policy builder.
 *
 * Vendor origins are grouped by integration so adding / removing a vendor
 * is a single self-contained block. The builder merges them per-directive
 * and layers on environment-dependent values (asset prefix, Vercel preview,
 * dev-mode eval) at call time.
 *
 * To add a new vendor: create a block in `VENDORS`, land an ADR.
 */

import { mediaOrigin, R2_S3_CSP_SOURCE } from "@eleva/config/media-host"

// ---------------------------------------------------------------------------
// Vendor definitions — one block per integration
// ---------------------------------------------------------------------------

type VendorEntry = Partial<Record<string, readonly string[]>>

const VENDORS: Record<string, VendorEntry> = {
  stripe: {
    scriptSrc: ["https://js.stripe.com", "https://connect-js.stripe.com"],
    connectSrc: [
      "https://api.stripe.com",
      "https://m.stripe.com",
      "https://js.stripe.com",
      "https://connect-js.stripe.com",
    ],
    frameSrc: [
      "https://js.stripe.com",
      "https://connect-js.stripe.com",
      "https://*.stripe.com",
    ],
    formAction: ["https://connect-js.stripe.com"],
  },
  // Daily's fallback domains are required too: without them failover calls
  // die. https://docs.daily.co/guides/privacy-and-security/content-security-policy
  daily: {
    scriptSrc: [
      "https://*.daily.co",
      "https://*.dailywebrtc.com",
      "https://*.dailywebrtc.net",
    ],
    connectSrc: [
      "https://*.daily.co",
      "https://*.dailywebrtc.com",
      "https://*.dailywebrtc.net",
      "https://*.pluot.blue",
      "wss://*.daily.co",
      "wss://*.dailywebrtc.com",
      "wss://*.dailywebrtc.net",
    ],
    frameSrc: ["https://*.daily.co"],
    mediaSrc: ["https://*.daily.co"],
  },
  sentry: {
    scriptSrc: ["https://cdn.sentry-cdn.com"],
    connectSrc: ["https://*.sentry.io", "https://*.ingest.sentry.io"],
  },
  inth: {
    connectSrc: ["https://*.inth.app"],
  },
  beehiiv: {
    connectSrc: ["https://*.beehiiv.com"],
    frameSrc: ["https://*.beehiiv.com", "https://embed.beehiiv.com"],
    formAction: ["https://*.beehiiv.com"],
  },
  eleva: {
    connectSrc: ["https://api.eleva.care"],
  },
  // ADR-025: browsers PUT presigned uploads straight to the R2 S3 endpoint.
  // The media host itself is per-environment, see resolveAllowlist().
  r2: {
    connectSrc: [R2_S3_CSP_SOURCE],
  },
}

// ---------------------------------------------------------------------------
// Base directives (self + scheme sources that don't belong to any vendor)
// ---------------------------------------------------------------------------

const BASE_DIRECTIVES: Record<string, readonly string[]> = {
  // Anything not named below (manifest, child frames, …) stays same-origin.
  defaultSrc: ["'self'"],
  // 'unsafe-inline' without a nonce is an accepted risk for now: see
  // docs/eleva-v3/decision-log.md (2026-12-07, CSP nonce).
  scriptSrc: ["'self'", "'unsafe-inline'"],
  connectSrc: ["'self'"],
  frameSrc: ["'self'"],
  imgSrc: ["'self'", "data:", "blob:", "https:"],
  styleSrc: ["'self'", "'unsafe-inline'"],
  fontSrc: ["'self'", "data:"],
  mediaSrc: ["'self'", "blob:"],
  workerSrc: ["'self'", "blob:"],
  formAction: ["'self'"],
  frameAncestors: ["'none'"],
  baseUri: ["'self'"],
  objectSrc: ["'none'"],
}

// ---------------------------------------------------------------------------
// Merge helpers
// ---------------------------------------------------------------------------

function mergeVendors(): Record<string, string[]> {
  const result: Record<string, string[]> = {}
  for (const [key, values] of Object.entries(BASE_DIRECTIVES)) {
    result[key] = [...values]
  }
  for (const vendor of Object.values(VENDORS)) {
    for (const [directive, origins] of Object.entries(vendor)) {
      if (!origins) continue
      result[directive] ??= []
      result[directive].push(...origins)
    }
  }
  return result
}

/**
 * Vercel Live / Vercel Toolbar origins, per directive.
 *
 * Loaded by the platform from `https://vercel.live/_next-live/...` and
 * websocket-collaborates via `*.pusher.com`. The Toolbar (Comments,
 * Feature Flags, Edit Mode, Layout Shift Tool, Accessibility Audit,
 * etc.) is enabled by default on preview deployments and can ALSO be
 * enabled in production via Vercel project settings or the browser
 * extension. The trigger is therefore "any Vercel deployment", not
 * just preview.
 *
 * Minimal set sourced from the official Vercel docs + community
 * verification:
 *   - https://vercel.com/docs/workflow-collaboration/comments/specialized-usage
 *   - https://github.com/vercel/next.js/discussions/56562
 */
const VERCEL_LIVE: Record<string, readonly string[]> = {
  scriptSrc: ["https://vercel.live", "https://vercel.com"],
  connectSrc: [
    "https://vercel.live",
    "https://vercel.com",
    "https://*.pusher.com",
    "wss://*.pusher.com",
  ],
  frameSrc: ["https://vercel.live", "https://vercel.com"],
  imgSrc: ["https://vercel.live", "https://vercel.com"],
  styleSrc: ["https://vercel.com"],
  fontSrc: ["https://vercel.live", "https://assets.vercel.com"],
}

function resolveAllowlist(): Record<string, string[]> {
  const merged = mergeVendors()

  const ASSET_PREFIX_VARS = [
    "APP_ASSET_PREFIX",
    "API_ASSET_PREFIX",
    "EXPERT_ASSET_PREFIX",
    "TEAM_ASSET_PREFIX",
    "ACADEMY_ASSET_PREFIX",
    "ACCOUNT_ASSET_PREFIX",
    "DOCS_ASSET_PREFIX",
  ] as const
  const assetOrigin = [
    ...new Set(
      ASSET_PREFIX_VARS.flatMap((v) =>
        process.env[v] ? [process.env[v]!] : []
      )
    ),
  ]

  // Allow Vercel Live whenever we are on Vercel infra. The platform
  // injects the toolbar script only when enabled (preview default, or
  // production via project settings), so extra CSP entries are inert
  // when the script is not loaded.
  const isOnVercel = process.env.VERCEL === "1"

  const isDev = process.env.NODE_ENV === "development"
  // Every Vercel deployment is HTTPS; a local `next start` on http://localhost
  // must not be told to upgrade its own requests.
  const upgradeInsecure = process.env.NODE_ENV === "production" && isOnVercel

  if (assetOrigin.length) {
    for (const d of ["scriptSrc", "connectSrc", "styleSrc", "fontSrc"]) {
      merged[d]?.push(...assetOrigin)
    }
  }
  if (isOnVercel) {
    for (const [directive, origins] of Object.entries(VERCEL_LIVE)) {
      merged[directive] ??= []
      merged[directive].push(...origins)
    }
  }
  if (isDev) {
    merged.scriptSrc?.push("'unsafe-eval'", "'wasm-unsafe-eval'")
    merged.connectSrc?.push("http://127.0.0.1:*")
  }

  // ADR-024: marketing video + posters. `<video>` needs media-src.
  const media = mediaOrigin()
  if (media) {
    merged.imgSrc?.push(media)
    merged.mediaSrc?.push(media)
  }

  // Browsers call the API host this deployment is built for (staging,
  // preview or local), which is not always api.eleva.care.
  const api = apiOrigin()
  if (api && !merged.connectSrc?.includes(api)) merged.connectSrc?.push(api)

  const branded = dailyDomainAllowlist()
  for (const [directive, origins] of Object.entries(branded)) {
    merged[directive] ??= []
    merged[directive].push(...origins)
  }

  // Valueless directive: rendered as the bare name.
  if (upgradeInsecure) merged.upgradeInsecureRequests = []

  return merged
}

function apiOrigin(): string | null {
  const raw = process.env.NEXT_PUBLIC_API_URL?.trim()
  if (!raw) return null
  try {
    return new URL(raw).origin
  } catch {
    return null
  }
}

function dailyDomainAllowlist(): Record<string, string[]> {
  const https = brandedDailyHttpsOrigin()
  if (!https) return {}
  const wss = https.replace(/^https:/, "wss:")
  return {
    connectSrc: [https, wss],
    frameSrc: [https],
    mediaSrc: [https],
  }
}

/** HTTPS Daily origins allowed for camera/mic on join routes. */
export function dailyHttpsOrigins(): string[] {
  const origins = ["https://*.daily.co"]
  const branded = brandedDailyHttpsOrigin()
  if (branded && !origins.includes(branded)) origins.push(branded)
  return origins
}

function brandedDailyHttpsOrigin(): string | null {
  const raw = process.env.DAILY_DOMAIN?.trim()
  if (!raw) return null
  try {
    const url = raw.includes("://") ? new URL(raw) : new URL(`https://${raw}`)
    const host = url.hostname
    if (!host) return null
    const fqdn = host.includes(".") ? host : `${host}.daily.co`
    return `https://${fqdn}`
  } catch {
    return null
  }
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export type CspDirective = keyof typeof BASE_DIRECTIVES

/** @deprecated Use `buildCspHeader()` — kept for tests that inspect the static list. */
export const CSP_ALLOWLIST = mergeVendors()

export function buildCspHeader(
  overrides: Partial<Record<string, readonly string[]>> = {}
): string {
  const allowlist = resolveAllowlist()
  const merged: Record<string, readonly string[]> = { ...allowlist }
  for (const [k, v] of Object.entries(overrides)) {
    if (v) merged[k] = v
  }
  const dashed = (camel: string) =>
    camel.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)
  return Object.entries(merged)
    .map(([k, v]) => (v.length ? `${dashed(k)} ${v.join(" ")}` : dashed(k)))
    .join("; ")
}
