import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { buildCspHeader, CSP_ALLOWLIST } from "./csp"

describe("buildCspHeader", () => {
  it("emits kebab-cased directives separated by ; ", () => {
    const header = buildCspHeader()
    expect(header).toContain("script-src ")
    expect(header).toContain("connect-src ")
    expect(header).toContain("frame-ancestors ")
  })

  it("includes Stripe + Daily hosts in connect-src and frame-src", () => {
    const header = buildCspHeader()
    expect(header).toMatch(/connect-src[^;]*api\.stripe\.com/)
    expect(header).toMatch(/frame-src[^;]*daily\.co/)
    expect(header).toMatch(/connect-src[^;]*wss:\/\/\*\.daily\.co/)
    // The call bundle loads through a script tag, and failover needs both
    // fallback domains.
    for (const domain of [
      "daily\\.co",
      "dailywebrtc\\.com",
      "dailywebrtc\\.net",
    ]) {
      expect(header).toMatch(
        new RegExp(`script-src[^;]*https://\\*\\.${domain}`)
      )
      expect(header).toMatch(
        new RegExp(`connect-src[^;]*wss://\\*\\.${domain}`)
      )
    }
    expect(header).not.toMatch(/script-src[^;]*unsafe-eval/)
  })

  it("allows the media host in img-src and media-src (ADR-024)", () => {
    const prev = process.env.NEXT_PUBLIC_MEDIA_BASE_URL
    process.env.NEXT_PUBLIC_MEDIA_BASE_URL = "https://media.example.com"
    try {
      const header = buildCspHeader()
      expect(header).toMatch(/img-src[^;]*https:\/\/media\.example\.com/)
      expect(header).toMatch(/media-src[^;]*https:\/\/media\.example\.com/)
    } finally {
      if (prev === undefined) delete process.env.NEXT_PUBLIC_MEDIA_BASE_URL
      else process.env.NEXT_PUBLIC_MEDIA_BASE_URL = prev
    }
  })

  it("adds no media origin when the host is not configured", () => {
    const header = buildCspHeader()
    expect(header).not.toContain("blob.vercel-storage.com")
    expect(header).not.toMatch(/media-src[^;]*media\.example\.com/)
  })

  it("allows the API origin this deployment calls from the browser", () => {
    const prev = process.env.NEXT_PUBLIC_API_URL
    process.env.NEXT_PUBLIC_API_URL = "https://api.dev.eleva.care/v1"
    try {
      const header = buildCspHeader()
      expect(header).toMatch(/connect-src[^;]*https:\/\/api\.dev\.eleva\.care/)
      expect(header).not.toContain("api.dev.eleva.care/v1")
    } finally {
      if (prev === undefined) delete process.env.NEXT_PUBLIC_API_URL
      else process.env.NEXT_PUBLIC_API_URL = prev
    }
  })

  it("does not repeat api.eleva.care when it is the configured API", () => {
    const prev = process.env.NEXT_PUBLIC_API_URL
    process.env.NEXT_PUBLIC_API_URL = "https://api.eleva.care"
    try {
      const connect = buildCspHeader()
        .split("; ")
        .find((d) => d.startsWith("connect-src "))!
        .split(" ")
      expect(
        connect.filter((s) => s === "https://api.eleva.care")
      ).toHaveLength(1)
    } finally {
      if (prev === undefined) delete process.env.NEXT_PUBLIC_API_URL
      else process.env.NEXT_PUBLIC_API_URL = prev
    }
  })

  it("allows presigned uploads to the EU R2 endpoint only (ADR-025)", () => {
    const header = buildCspHeader()
    expect(header).toMatch(
      /connect-src[^;]*https:\/\/\*\.eu\.r2\.cloudflarestorage\.com/
    )
    expect(header).not.toMatch(/https:\/\/\*\.r2\.cloudflarestorage\.com/)
  })

  it("adds the branded Daily domain when DAILY_DOMAIN is set", () => {
    const prev = process.env.DAILY_DOMAIN
    process.env.DAILY_DOMAIN = "eleva"
    try {
      const header = buildCspHeader()
      expect(header).toMatch(/connect-src[^;]*https:\/\/eleva\.daily\.co/)
      expect(header).toMatch(/connect-src[^;]*wss:\/\/eleva\.daily\.co/)
      expect(header).toMatch(/frame-src[^;]*https:\/\/eleva\.daily\.co/)
    } finally {
      if (prev === undefined) delete process.env.DAILY_DOMAIN
      else process.env.DAILY_DOMAIN = prev
    }
  })

  it("strips a path from DAILY_DOMAIN so Permissions-Policy origins stay valid", () => {
    const prev = process.env.DAILY_DOMAIN
    process.env.DAILY_DOMAIN = "https://eleva.daily.co/unused"
    try {
      const header = buildCspHeader()
      expect(header).toMatch(
        /connect-src[^;]*https:\/\/eleva\.daily\.co(?:\s|;|$)/
      )
      expect(header).not.toMatch(/eleva\.daily\.co\//)
    } finally {
      if (prev === undefined) delete process.env.DAILY_DOMAIN
      else process.env.DAILY_DOMAIN = prev
    }
  })

  it("includes sentry ingest domains in connect-src", () => {
    const header = buildCspHeader()
    expect(header).toMatch(/connect-src[^;]*sentry\.io/)
  })

  it("locks frame-ancestors to none by default", () => {
    const header = buildCspHeader()
    expect(header).toMatch(/frame-ancestors 'none'/)
  })

  it("accepts overrides", () => {
    const header = buildCspHeader({ connectSrc: ["'self'"] })
    expect(header).toMatch(/connect-src 'self'/)
    // Stripe NOT present any more in this header.
    expect(header).not.toMatch(/connect-src[^;]*stripe\.com/)
  })

  it("exposes the underlying allowlist as a constant", () => {
    expect(CSP_ALLOWLIST.scriptSrc?.length).toBeGreaterThan(0)
    expect(CSP_ALLOWLIST.connectSrc?.length).toBeGreaterThan(0)
  })
})

describe("buildCspHeader - Vercel Live", () => {
  const originalEnv = process.env.VERCEL

  beforeEach(() => {
    process.env.VERCEL = "1"
  })

  afterEach(() => {
    if (originalEnv === undefined) {
      delete process.env.VERCEL
    } else {
      process.env.VERCEL = originalEnv
    }
  })

  it("includes vercel.live in script-src on any Vercel deployment", () => {
    const header = buildCspHeader()
    expect(header).toMatch(/script-src[^;]*https:\/\/vercel\.live/)
  })

  it("includes vercel.com in script-src on any Vercel deployment", () => {
    const header = buildCspHeader()
    expect(header).toMatch(/script-src[^;]*https:\/\/vercel\.com/)
  })

  it("includes pusher websocket origin in connect-src", () => {
    const header = buildCspHeader()
    expect(header).toMatch(/connect-src[^;]*wss:\/\/\*\.pusher\.com/)
    expect(header).toMatch(/connect-src[^;]*https:\/\/\*\.pusher\.com/)
  })

  it("includes vercel.live in connect-src, frame-src, img-src, font-src", () => {
    const header = buildCspHeader()
    expect(header).toMatch(/connect-src[^;]*https:\/\/vercel\.live/)
    expect(header).toMatch(/frame-src[^;]*https:\/\/vercel\.live/)
    expect(header).toMatch(/img-src[^;]*https:\/\/vercel\.live/)
    expect(header).toMatch(/font-src[^;]*https:\/\/vercel\.live/)
  })

  it("includes assets.vercel.com in font-src", () => {
    const header = buildCspHeader()
    expect(header).toMatch(/font-src[^;]*https:\/\/assets\.vercel\.com/)
  })

  it("includes vercel.com in style-src", () => {
    const header = buildCspHeader()
    expect(header).toMatch(/style-src[^;]*https:\/\/vercel\.com/)
  })
})

describe("buildCspHeader - off-Vercel deployments", () => {
  const originalEnv = process.env.VERCEL

  beforeEach(() => {
    delete process.env.VERCEL
  })

  afterEach(() => {
    if (originalEnv !== undefined) {
      process.env.VERCEL = originalEnv
    }
  })

  it("does NOT include vercel.live when not on Vercel", () => {
    const header = buildCspHeader()
    expect(header).not.toMatch(/script-src[^;]*vercel\.live/)
    expect(header).not.toMatch(/connect-src[^;]*pusher\.com/)
  })
})

describe("buildCspHeader - baseline directives", () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it("falls back to self, blocks plugins and pins the base URL", () => {
    const header = buildCspHeader()
    expect(header).toMatch(/(^|; )default-src 'self'(;|$)/)
    expect(header).toMatch(/(^|; )object-src 'none'(;|$)/)
    expect(header).toMatch(/(^|; )base-uri 'self'(;|$)/)
  })

  it("upgrades insecure requests on Vercel production builds", () => {
    vi.stubEnv("NODE_ENV", "production")
    vi.stubEnv("VERCEL", "1")
    const header = buildCspHeader()
    expect(header).toMatch(/(^|; )upgrade-insecure-requests(;|$)/)
    expect(header).not.toMatch(/upgrade-insecure-requests /)
  })

  it("does not upgrade a local production server or dev", () => {
    vi.stubEnv("NODE_ENV", "production")
    vi.stubEnv("VERCEL", "")
    expect(buildCspHeader()).not.toContain("upgrade-insecure-requests")
    vi.stubEnv("NODE_ENV", "development")
    vi.stubEnv("VERCEL", "1")
    expect(buildCspHeader()).not.toContain("upgrade-insecure-requests")
  })

  it("keeps every third party the apps load", () => {
    const header = buildCspHeader()
    const directive = (name: string) =>
      header.split("; ").find((d) => d.startsWith(`${name} `)) ?? ""
    expect(directive("script-src")).toContain("https://js.stripe.com")
    expect(directive("frame-src")).toContain("https://*.beehiiv.com")
    expect(directive("connect-src")).toContain("https://*.inth.app")
    expect(directive("connect-src")).toContain("https://*.daily.co")
    expect(directive("connect-src")).toContain("https://*.ingest.sentry.io")
  })
})
