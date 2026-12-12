import { memoryAdapter } from "better-auth/adapters/memory"
import { testUtils } from "better-auth/plugins"
import { beforeAll, describe, expect, it, vi } from "vitest"
import type { AuthSecondaryStorage } from "./secondary-storage"

/**
 * Someone removed from a clinic (11.11): their sessions that had the clinic
 * open move to their own Space. Driven through Eleva's own auth
 * configuration with sessions in a store kept in memory, as production
 * keeps them in Redis, so Better Auth's own session list is what is read
 * and written.
 */

vi.mock("@eleva/db", async () => ({
  db: () => {
    throw new Error("sessions are read from the session store, not Postgres")
  },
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

import { createAuthForTest } from "./auth"
import {
  clearActiveWorkspaceWith,
  type SessionStore,
} from "./clear-active-workspace"

/** Redis, as far as sessions use it: values that end. */
function memoryStorage(): AuthSecondaryStorage {
  const kept = new Map<string, { value: string; endsAt: number | null }>()
  const live = (key: string) => {
    const entry = kept.get(key)
    if (entry && entry.endsAt !== null && entry.endsAt <= Date.now()) {
      kept.delete(key)
      return undefined
    }
    return entry
  }
  return {
    get: async (key) => live(key)?.value ?? null,
    set: async (key, value, ttl) => {
      kept.set(key, { value, endsAt: ttl ? Date.now() + ttl * 1000 : null })
    },
    delete: async (key) => {
      kept.delete(key)
    },
    getAndDelete: async (key) => {
      const value = live(key)?.value ?? null
      kept.delete(key)
      return value
    },
    increment: async (key, ttl) => {
      const entry = live(key)
      if (!entry) {
        kept.set(key, { value: "1", endsAt: Date.now() + ttl * 1000 })
        return 1
      }
      entry.value = String(Number(entry.value) + 1)
      return Number(entry.value)
    },
  }
}

type Context = Awaited<SessionStore["$context"]> & {
  test: { login: (input: { userId: string }) => Promise<{ token: string }> }
}

const tables: Record<string, Record<string, unknown>[]> = {
  user: [],
  session: [],
  account: [],
  verification: [],
}
let store: SessionStore
let ctx: Context

beforeAll(async () => {
  const created = createAuthForTest({
    database: memoryAdapter(tables),
    plugins: [testUtils()],
    secondaryStorage: memoryStorage(),
  }) as unknown as SessionStore
  store = created
  ctx = (await created.$context) as Context
})

async function personWithSessions(activeOrgIds: (string | null)[]) {
  const userId = crypto.randomUUID()
  tables.user!.push({
    id: userId,
    email: `${userId}@example.test`,
    name: "Leonor",
    emailVerified: true,
    banned: false,
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
  })
  const tokens: string[] = []
  for (const activeOrganizationId of activeOrgIds) {
    const { token } = await ctx.test.login({ userId })
    await ctx.internalAdapter.updateSession(token, { activeOrganizationId })
    tokens.push(token)
  }
  return { userId, tokens }
}

async function activeOrgs(userId: string) {
  const sessions = await ctx.internalAdapter.listSessions(userId)
  return Object.fromEntries(
    sessions.map((session) => [
      session.token,
      session.activeOrganizationId ?? null,
    ])
  )
}

describe("clearActiveWorkspaceWith", () => {
  const CLINIC = crypto.randomUUID()
  const OTHER_CLINIC = crypto.randomUUID()
  const SPACE = crypto.randomUUID()

  it("moves only the sessions that had the clinic open, to the person's Space", async () => {
    const { userId, tokens } = await personWithSessions([
      CLINIC,
      OTHER_CLINIC,
      CLINIC,
      null,
    ])
    const fallbackOrgId = vi.fn(async () => SPACE)

    const moved = await clearActiveWorkspaceWith(store, {
      userId,
      orgId: CLINIC,
      fallbackOrgId,
    })

    expect(moved).toBe(2)
    expect(fallbackOrgId).toHaveBeenCalledTimes(1)
    expect(await activeOrgs(userId)).toEqual({
      [tokens[0]!]: SPACE,
      [tokens[1]!]: OTHER_CLINIC,
      [tokens[2]!]: SPACE,
      [tokens[3]!]: null,
    })
  })

  it("changes nothing, and reads nothing more, when no session had it open", async () => {
    const { userId } = await personWithSessions([OTHER_CLINIC])
    const fallbackOrgId = vi.fn(async () => SPACE)
    expect(
      await clearActiveWorkspaceWith(store, {
        userId,
        orgId: CLINIC,
        fallbackOrgId,
      })
    ).toBe(0)
    expect(fallbackOrgId).not.toHaveBeenCalled()
  })

  it("leaves no workspace chosen rather than the one being left", async () => {
    const { userId, tokens } = await personWithSessions([CLINIC])
    await clearActiveWorkspaceWith(store, {
      userId,
      orgId: CLINIC,
      // A read that raced the delete still names the clinic.
      fallbackOrgId: async () => CLINIC,
    })
    expect(await activeOrgs(userId)).toEqual({ [tokens[0]!]: null })
  })

  it("never touches another person's sessions", async () => {
    const other = await personWithSessions([CLINIC])
    const { userId } = await personWithSessions([CLINIC])
    await clearActiveWorkspaceWith(store, {
      userId,
      orgId: CLINIC,
      fallbackOrgId: async () => SPACE,
    })
    expect(await activeOrgs(other.userId)).toEqual({
      [other.tokens[0]!]: CLINIC,
    })
  })
})
