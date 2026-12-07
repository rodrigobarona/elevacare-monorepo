import { afterEach, describe, expect, it, vi } from "vitest"
import {
  DEFAULT_C15T_BACKEND_URL,
  isConsentGateBypassed,
  isConsentRuntimeConfigured,
  resolveC15tBackendUrl,
} from "./env"

describe("consent runtime decision", () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it("falls back to the default backend, as the banner config does", () => {
    vi.stubEnv("NEXT_PUBLIC_C15T_BACKEND_URL", "")
    expect(resolveC15tBackendUrl()).toBe(DEFAULT_C15T_BACKEND_URL)
    // The gate must not treat consent as "off" while the banner shows.
    expect(isConsentRuntimeConfigured()).toBe(true)
  })

  it("uses the configured backend when set", () => {
    vi.stubEnv("NEXT_PUBLIC_C15T_BACKEND_URL", " https://x.inth.app ")
    expect(resolveC15tBackendUrl()).toBe("https://x.inth.app")
  })

  it("bypasses the gate only with the explicit flag outside production", () => {
    vi.stubEnv("NODE_ENV", "development")
    vi.stubEnv("NEXT_PUBLIC_ELEVA_CONSENT_GATE_BYPASS", "1")
    expect(isConsentGateBypassed()).toBe(true)
    expect(isConsentRuntimeConfigured()).toBe(false)

    vi.stubEnv("NEXT_PUBLIC_ELEVA_CONSENT_GATE_BYPASS", "true")
    expect(isConsentGateBypassed()).toBe(false)
  })

  it("never bypasses the gate in production", () => {
    vi.stubEnv("NODE_ENV", "production")
    vi.stubEnv("NEXT_PUBLIC_ELEVA_CONSENT_GATE_BYPASS", "1")
    vi.stubEnv("NEXT_PUBLIC_C15T_BACKEND_URL", "")
    expect(isConsentGateBypassed()).toBe(false)
    expect(isConsentRuntimeConfigured()).toBe(true)
  })
})
