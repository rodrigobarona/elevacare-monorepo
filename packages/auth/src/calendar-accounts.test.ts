import { describe, expect, it, vi } from "vitest"

vi.mock("@eleva/db", () => ({ auth: {}, db: () => ({}), main: {} }))
vi.mock("@eleva/audit", () => ({ withAudit: vi.fn() }))

const { emailFromIdToken, hasCalendarScope, withoutCalendarScopes } =
  await import("./calendar-accounts")
const { CALENDAR_OAUTH_SCOPES } = await import("./client")

const SIGN_IN = ["openid", "email", "profile"]
const GOOGLE = "https://www.googleapis.com/auth/"
/** The stored form: Better Auth joins what the provider granted with commas. */
const stored = (...scopes: string[]) => scopes.join(",")

function token(claims: Record<string, unknown>): string {
  const part = (value: unknown) =>
    Buffer.from(JSON.stringify(value)).toString("base64url")
  return `${part({ alg: "RS256" })}.${part(claims)}.signature`
}

describe("emailFromIdToken", () => {
  it("reads the sign-in email", () => {
    expect(emailFromIdToken(token({ email: "member@example.com" }))).toBe(
      "member@example.com"
    )
  })

  it("falls back to preferred_username when it is an address", () => {
    expect(
      emailFromIdToken(token({ preferred_username: "ana@clinic.pt" }))
    ).toBe("ana@clinic.pt")
    expect(emailFromIdToken(token({ preferred_username: "ana" }))).toBeNull()
  })

  it("returns null for a missing or malformed token", () => {
    expect(emailFromIdToken(null)).toBeNull()
    expect(emailFromIdToken("not-a-jwt")).toBeNull()
    expect(emailFromIdToken("a.%%%.c")).toBeNull()
  })
})

describe("hasCalendarScope", () => {
  it("counts an account granted exactly what a connection asks for", () => {
    expect(
      hasCalendarScope(
        "google",
        stored(...SIGN_IN, ...CALENDAR_OAUTH_SCOPES.google)
      )
    ).toBe(true)
    expect(
      hasCalendarScope(
        "microsoft",
        stored(...SIGN_IN, ...CALENDAR_OAUTH_SCOPES.microsoft)
      )
    ).toBe(true)
  })

  it("does not count an account that only signs in", () => {
    expect(hasCalendarScope("google", stored(...SIGN_IN))).toBe(false)
    expect(hasCalendarScope("microsoft", "openid,profile,email")).toBe(false)
    expect(hasCalendarScope("google", null)).toBe(false)
    expect(hasCalendarScope("google", "")).toBe(false)
  })

  it("counts either Google scope that reads busy times or writes sessions", () => {
    for (const scope of ["calendar.events.freebusy", "calendar.events.owned"]) {
      expect(
        hasCalendarScope("google", stored(...SIGN_IN, GOOGLE + scope))
      ).toBe(true)
    }
  })

  it("does not count the calendar list alone: nothing can be read from it", () => {
    expect(
      hasCalendarScope(
        "google",
        stored(...SIGN_IN, `${GOOGLE}calendar.calendarlist.readonly`)
      )
    ).toBe(false)
  })

  it("still counts an account connected with the broader scopes of before", () => {
    expect(
      hasCalendarScope(
        "google",
        stored(
          ...SIGN_IN,
          `${GOOGLE}calendar.readonly`,
          `${GOOGLE}calendar.events`
        )
      )
    ).toBe(true)
  })

  it("stops counting an account once its calendar is disconnected", () => {
    const granted = stored(...SIGN_IN, ...CALENDAR_OAUTH_SCOPES.google)
    expect(
      hasCalendarScope("google", withoutCalendarScopes("google", granted))
    ).toBe(false)
  })

  it("knows no calendar for another provider", () => {
    expect(
      hasCalendarScope("apple", stored(...CALENDAR_OAUTH_SCOPES.google))
    ).toBe(false)
  })
})

describe("withoutCalendarScopes", () => {
  it("keeps sign-in scopes and drops Google calendar ones", () => {
    expect(
      withoutCalendarScopes(
        "google",
        "openid,email,profile,https://www.googleapis.com/auth/calendar.calendarlist.readonly,https://www.googleapis.com/auth/calendar.events.owned"
      )
    ).toBe("openid,email,profile")
  })

  it("drops Microsoft calendar scopes in any case or separator", () => {
    expect(
      withoutCalendarScopes(
        "microsoft",
        "openid profile email User.Read Calendars.ReadWrite offline_access"
      )
    ).toBe("openid,profile,email,User.Read,offline_access")
  })

  it("returns null when nothing is left", () => {
    expect(
      withoutCalendarScopes(
        "google",
        "https://www.googleapis.com/auth/calendar.events.freebusy"
      )
    ).toBeNull()
    expect(withoutCalendarScopes("google", null)).toBeNull()
  })
})
