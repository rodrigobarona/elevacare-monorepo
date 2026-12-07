import { describe, expect, it } from "vitest"
import {
  configureLocalNeonProxy,
  localProxySettings,
  parseLocalProxyHosts,
} from "./neon-local"

describe("Neon's driver through the local proxy", () => {
  it("reads host:port pairs, and refuses anything else", () => {
    expect(
      parseLocalProxyHosts("db.localtest.me:4444, audit.localtest.me:4445")
    ).toEqual(
      new Map([
        ["db.localtest.me", 4444],
        ["audit.localtest.me", 4445],
      ])
    )
    expect(parseLocalProxyHosts(undefined).size).toBe(0)
    expect(() => parseLocalProxyHosts("db.localtest.me")).toThrow(/host:port/)
  })

  it("sends a listed host to its proxy and leaves Neon's hosts alone", () => {
    const { fetchEndpoint, wsProxy } = localProxySettings(
      new Map([["db.localtest.me", 4444]]),
      { fetchEndpoint: (host) => `https://api.${host}/sql` }
    )
    expect(fetchEndpoint("db.localtest.me", 5432)).toBe(
      "http://db.localtest.me:4444/sql"
    )
    expect(wsProxy("db.localtest.me", 5432)).toBe("db.localtest.me:4444/v1")
    expect(fetchEndpoint("ep-x.eu-central-1.aws.neon.tech", 5432)).toBe(
      "https://api.ep-x.eu-central-1.aws.neon.tech/sql"
    )
    expect(wsProxy("ep-x.eu-central-1.aws.neon.tech", 5432)).toBe(
      "ep-x.eu-central-1.aws.neon.tech/v2"
    )
  })

  it("does nothing unless asked, and never on production", () => {
    expect(configureLocalNeonProxy({})).toBe(false)
    expect(
      configureLocalNeonProxy({
        VERCEL_ENV: "production",
        NEON_LOCAL_PROXY_HOSTS: "db.localtest.me:4444",
      })
    ).toBe(false)
  })
})
