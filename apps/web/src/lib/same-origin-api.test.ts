import { readdirSync, readFileSync, statSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { BOTID_FUNNEL_ROUTES } from "./same-origin-api"

const API_APP = path.resolve(import.meta.dirname, "../../../api/src/app")

function routeFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name)
    if (statSync(full).isDirectory()) return routeFiles(full)
    return name === "route.ts" ? [full] : []
  })
}

/** Called from apps/app join pages, not the gateway funnel (see decision log). */
const NOT_FUNNEL = new Set(["sessions/[bookingId]/join"])

describe("BOTID_FUNNEL_ROUTES", () => {
  it("covers every enforceable BotID route the funnel can reach", () => {
    const enforceable = routeFiles(API_APP)
      .filter((file) => /enforceable:\s*true/.test(readFileSync(file, "utf8")))
      .map((file) => path.relative(API_APP, path.dirname(file)))
      .map((route) => route.split(path.sep).join("/"))
      .filter((route) => !NOT_FUNNEL.has(route))
      .sort()
    expect([...BOTID_FUNNEL_ROUTES].sort()).toEqual(enforceable)
  })
})
