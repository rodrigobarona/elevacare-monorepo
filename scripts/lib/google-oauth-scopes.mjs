/**
 * The Google scopes Eleva asks for, read from the code that asks for them,
 * so the operator's checklist and the guide cannot drift from it. Google
 * reviews an app scope by scope: a list that differs from what the app
 * requests gets the wrong thing reviewed.
 */
import { readFileSync } from "node:fs"
import path from "node:path"

/** Where `CALENDAR_OAUTH_SCOPES` lives (`@eleva/auth`). */
export const SCOPES_SOURCE = "packages/auth/src/client.ts"

/**
 * What every Google sign-in asks for. Better Auth's Google provider adds
 * these three itself; Eleva's provider config adds none.
 */
export const GOOGLE_SIGN_IN_SCOPES = ["openid", "email", "profile"]

const GOOGLE_SCOPE_PREFIX = "https://www.googleapis.com/auth/"

/**
 * The `google` list of `CALENDAR_OAUTH_SCOPES`, from the module's text.
 * Throws when the list cannot be found: an empty answer would print a
 * checklist with no calendar scopes and look like a pass.
 */
export function parseGoogleCalendarScopes(source) {
  const block = /CALENDAR_OAUTH_SCOPES\s*=\s*\{([\s\S]*?)\}\s*as const/.exec(
    source
  )
  const list = block && /\bgoogle:\s*\[([\s\S]*?)\]/.exec(block[1])
  const scopes = list
    ? [...list[1].matchAll(/["']([^"']+)["']/g)].map((match) => match[1])
    : []
  if (scopes.length === 0) {
    throw new Error(
      `Could not read CALENDAR_OAUTH_SCOPES.google from ${SCOPES_SOURCE}. Update scripts/lib/google-oauth-scopes.mjs to follow the code.`
    )
  }
  const foreign = scopes.filter((scope) => !isGoogleScopeUrl(scope))
  if (foreign.length > 0) {
    throw new Error(
      `CALENDAR_OAUTH_SCOPES.google holds values that are not Google scope URLs: ${foreign.join(", ")}`
    )
  }
  return scopes
}

export function isGoogleScopeUrl(value) {
  return value.startsWith(GOOGLE_SCOPE_PREFIX)
}

/** Every full Google scope URL written in a text, each once. */
export function googleScopeUrlsIn(text) {
  const found = text.match(
    /https:\/\/www\.googleapis\.com\/auth\/[A-Za-z0-9._-]*[A-Za-z0-9_-]/g
  )
  return [...new Set(found ?? [])]
}

export function readGoogleCalendarScopes(root) {
  return parseGoogleCalendarScopes(
    readFileSync(path.join(root, SCOPES_SOURCE), "utf8")
  )
}
