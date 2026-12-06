import { memoryAdapter } from "better-auth/adapters/memory"
import { testUtils } from "better-auth/plugins"
import { beforeAll, describe, expect, it, vi } from "vitest"

/**
 * Where Google is asked for consent and for offline access. Eleva's own
 * auth configuration (`createAuthForTest`) on Better Auth's in-memory
 * database: the addresses below are the ones the real auth server builds,
 * so they are what a browser is sent to.
 *
 * Not covered here: the return from Google. That Better Auth keeps a stored
 * refresh token when a later sign-in brings none is read from its source
 * (`handleOAuthUserInfo` drops undefined token fields), not run.
 */

type Row = Record<string, unknown>
const memory: Record<string, Row[]> = {}
const tables = new Proxy(memory, {
  get(target, model: string) {
    target[model] ??= []
    return target[model]
  },
})

// The staff guard on `/link-social` asks Postgres whether the person works
// in a staff workspace. Nobody here does.
vi.mock("@eleva/db", async () => ({
  db: () => ({
    select: () => ({
      from: () => ({
        innerJoin: () => ({
          where: () => ({ limit: async () => [] }),
        }),
      }),
    }),
  }),
  auth: await import("@eleva/db/schema/auth"),
}))

vi.mock("../provision-personal-space", () => ({
  provisionPersonalSpace: async () => undefined,
  findDefaultOrganizationId: async () => null,
}))

vi.stubEnv("BETTER_AUTH_SECRET", "test-secret-test-secret-test-secret-32")
vi.stubEnv("BETTER_AUTH_URL", "http://localhost:3002/auth")
vi.stubEnv("KV_REST_API_URL", "")
vi.stubEnv("KV_REST_API_TOKEN", "")
vi.stubEnv("GOOGLE_OAUTH_CLIENT_ID", "google-client-id")
vi.stubEnv("GOOGLE_OAUTH_CLIENT_SECRET", "google-client-secret")
vi.stubEnv("MICROSOFT_OAUTH_CLIENT_ID", "microsoft-client-id")
vi.stubEnv("MICROSOFT_OAUTH_CLIENT_SECRET", "microsoft-client-secret")

import { CALENDAR_OAUTH_PARAMS, CALENDAR_OAUTH_SCOPES } from "../client"
import { createAuthForTest } from "./auth"

const ORIGIN = "http://localhost:3002"
const BACK = "http://localhost:3004/expert/ana/calendars"

let auth: { handler: (request: Request) => Promise<Response> }
let cookie: string

beforeAll(async () => {
  const created = createAuthForTest({
    database: memoryAdapter(tables),
    plugins: [testUtils()],
  }) as unknown as typeof auth & {
    $context: Promise<{
      test: {
        login: (input: { userId: string }) => Promise<{ headers: Headers }>
      }
    }>
  }
  auth = created
  const user = {
    id: crypto.randomUUID(),
    email: "expert@example.test",
    name: "Expert",
    image: null,
    emailVerified: true,
    banned: false,
    banExpires: null,
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  tables.user!.push(user)
  const login = await (await created.$context).test.login({ userId: user.id })
  cookie = login.headers.get("cookie")!
})

/** `POST /auth/<path>` through the real handler; the address it answers. */
async function authorizationUrl(
  path: string,
  body: Row,
  headers: Record<string, string> = {}
): Promise<{ status: number; url: URL | null }> {
  const response = await auth.handler(
    new Request(`${ORIGIN}/auth${path}`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: ORIGIN,
        ...headers,
      },
      body: JSON.stringify({ ...body, disableRedirect: true }),
    })
  )
  const answer = (await response.json().catch(() => null)) as {
    url?: string
  } | null
  return {
    status: response.status,
    url: answer?.url ? new URL(answer.url) : null,
  }
}

function scopesOf(url: URL): string[] {
  return (url.searchParams.get("scope") ?? "").split(" ").filter(Boolean)
}

describe("signing in with Google", () => {
  it("asks for who the person is, and nothing else", async () => {
    const { status, url } = await authorizationUrl("/sign-in/social", {
      provider: "google",
      callbackURL: "http://localhost:3000/dashboard",
    })
    expect(status).toBe(200)
    expect(url?.origin).toBe("https://accounts.google.com")
    expect(scopesOf(url!).sort()).toEqual(["email", "openid", "profile"])
  })

  it("does not force Google's consent screen or ask for offline access", async () => {
    const { url } = await authorizationUrl("/sign-in/social", {
      provider: "google",
      callbackURL: "http://localhost:3000/dashboard",
    })
    // No `prompt`: Google asks the first time only. No `access_type`:
    // Google's default is online, so no refresh token is issued.
    expect(url?.searchParams.has("prompt")).toBe(false)
    expect(url?.searchParams.has("access_type")).toBe(false)
  })

  it("still gets a token that covers a calendar the expert connected earlier", async () => {
    // Each sign-in replaces the stored access token. With this parameter
    // the new one keeps the calendar permissions already granted.
    const { url } = await authorizationUrl("/sign-in/social", {
      provider: "google",
      callbackURL: "http://localhost:3000/dashboard",
    })
    expect(url?.searchParams.get("include_granted_scopes")).toBe("true")
  })
})

describe("connecting a Google calendar", () => {
  const connect = {
    provider: "google",
    callbackURL: BACK,
    scopes: [...CALENDAR_OAUTH_SCOPES.google],
    additionalParams: CALENDAR_OAUTH_PARAMS.google,
  }

  it("asks for consent and offline access, so Google returns a refresh token", async () => {
    const { status, url } = await authorizationUrl("/link-social", connect, {
      cookie,
    })
    expect(status).toBe(200)
    expect(url?.origin).toBe("https://accounts.google.com")
    expect(url?.searchParams.get("prompt")).toBe("consent")
    expect(url?.searchParams.get("access_type")).toBe("offline")
  })

  it("asks for the three calendar permissions beside who the person is", async () => {
    const { url } = await authorizationUrl("/link-social", connect, { cookie })
    expect(scopesOf(url!).sort()).toEqual(
      ["email", "openid", "profile", ...CALENDAR_OAUTH_SCOPES.google].sort()
    )
  })

  it("needs a signed-in person", async () => {
    const { status, url } = await authorizationUrl("/link-social", connect)
    expect(status).toBe(401)
    expect(url).toBeNull()
  })

  it("cannot be given a permission through the extra parameters", async () => {
    const { status, url } = await authorizationUrl(
      "/link-social",
      {
        ...connect,
        additionalParams: {
          ...CALENDAR_OAUTH_PARAMS.google,
          scope: "https://www.googleapis.com/auth/calendar",
        },
      },
      { cookie }
    )
    expect(status).toBe(400)
    expect(url).toBeNull()
  })
})

describe("the other Google and Microsoft links", () => {
  it("adds Google as a way to sign in without a consent screen each time", async () => {
    // The account app's Security page: no calendar, so no extra parameters.
    const { status, url } = await authorizationUrl(
      "/link-social",
      { provider: "google", callbackURL: "http://localhost:3001/security" },
      { cookie }
    )
    expect(status).toBe(200)
    expect(url?.searchParams.has("prompt")).toBe(false)
    expect(url?.searchParams.has("access_type")).toBe(false)
  })

  it("connects an Outlook calendar with its scopes alone", async () => {
    const { status, url } = await authorizationUrl(
      "/link-social",
      {
        provider: "microsoft",
        callbackURL: BACK,
        scopes: [...CALENDAR_OAUTH_SCOPES.microsoft],
        additionalParams: CALENDAR_OAUTH_PARAMS.microsoft,
      },
      { cookie }
    )
    expect(status).toBe(200)
    expect(scopesOf(url!)).toEqual(
      expect.arrayContaining([...CALENDAR_OAUTH_SCOPES.microsoft])
    )
  })
})
