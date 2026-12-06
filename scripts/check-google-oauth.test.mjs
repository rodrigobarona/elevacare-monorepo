import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { readFileSync } from "node:fs"
import path from "node:path"
import { test } from "node:test"
import {
  googleScopeUrlsIn,
  parseGoogleCalendarScopes,
  readGoogleCalendarScopes,
} from "./lib/google-oauth-scopes.mjs"

const ROOT = path.resolve(import.meta.dirname, "..")
const GUIDE = "docs/eleva-v3/operator-tasks/google-oauth-setup.md"
const sorted = (list) => [...list].sort()

// Read from the code, so these tests follow it when the scopes change.
const requested = readGoogleCalendarScopes(ROOT)

test("the code's Google calendar scopes can be read", () => {
  assert.ok(requested.length > 0)
  for (const scope of requested) {
    assert.match(scope, /^https:\/\/www\.googleapis\.com\/auth\/calendar\./)
  }
})

test("the operator guide lists the scopes the code asks for, and no other", () => {
  const guide = readFileSync(path.join(ROOT, GUIDE), "utf8")
  assert.deepEqual(sorted(googleScopeUrlsIn(guide)), sorted(requested))
})

test("the checklist command prints the scopes the code asks for, and no other", () => {
  const run = spawnSync(
    process.execPath,
    [path.join(ROOT, "scripts/check-google-oauth.mjs")],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        GOOGLE_OAUTH_CLIENT_ID: "client-id",
        GOOGLE_OAUTH_CLIENT_SECRET: "client-secret",
        BETTER_AUTH_URL: "http://localhost:3002/auth",
      },
    }
  )
  assert.equal(run.status, 0, run.stderr)
  assert.deepEqual(sorted(googleScopeUrlsIn(run.stdout)), sorted(requested))
  for (const scope of ["openid", "email", "profile"]) {
    assert.match(run.stdout, new RegExp(`^\\s+- ${scope}$`, "m"))
  }
})

test("a scope list in another shape is read too", () => {
  const source = `
    export const CALENDAR_OAUTH_SCOPES = {
      microsoft: ["Calendars.ReadWrite"],
      google: ['https://www.googleapis.com/auth/calendar.events.owned'],
    } as const`
  assert.deepEqual(parseGoogleCalendarScopes(source), [
    "https://www.googleapis.com/auth/calendar.events.owned",
  ])
})

test("a list that cannot be read stops the command; it never prints an empty one", () => {
  assert.throws(
    () => parseGoogleCalendarScopes("export const SOMETHING_ELSE = {}"),
    /Could not read CALENDAR_OAUTH_SCOPES\.google/
  )
  assert.throws(
    () =>
      parseGoogleCalendarScopes(
        `export const CALENDAR_OAUTH_SCOPES = { google: [] } as const`
      ),
    /Could not read CALENDAR_OAUTH_SCOPES\.google/
  )
  assert.throws(
    () =>
      parseGoogleCalendarScopes(
        `export const CALENDAR_OAUTH_SCOPES = { google: ["calendar"] } as const`
      ),
    /not Google scope URLs/
  )
})

test("scope URLs are found whole, without a sentence's full stop", () => {
  assert.deepEqual(
    googleScopeUrlsIn(
      "Ask for https://www.googleapis.com/auth/calendar.events.owned. And `https://www.googleapis.com/auth/calendar.events.owned` again."
    ),
    ["https://www.googleapis.com/auth/calendar.events.owned"]
  )
})
