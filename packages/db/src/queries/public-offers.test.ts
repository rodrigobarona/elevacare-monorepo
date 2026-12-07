import { describe, expect, it } from "vitest"
import {
  decodeMarketplaceCursor,
  encodeMarketplaceCursor,
  isBookingLinkUsable,
  MAX_MARKETPLACE_OFFSET,
  nextMarketplaceCursor,
  orderSessionModes,
  toMinutes,
} from "./public-offers"

describe("marketplace cursor", () => {
  it("round-trips an offset", () => {
    const encoded = encodeMarketplaceCursor(48)
    expect(decodeMarketplaceCursor(encoded)).toBe(48)
  })

  it("treats a missing or malformed cursor as the first page", () => {
    expect(decodeMarketplaceCursor()).toBe(0)
    expect(decodeMarketplaceCursor("not-base64")).toBe(0)
    expect(decodeMarketplaceCursor(encodeMarketplaceCursor(-3))).toBe(0)
  })

  it("clamps a crafted deep offset so the list cannot scan unbounded rows", () => {
    expect(decodeMarketplaceCursor(encodeMarketplaceCursor(1e12))).toBe(
      MAX_MARKETPLACE_OFFSET
    )
  })

  it("stops nextCursor once the next offset would pass the clamp", () => {
    expect(nextMarketplaceCursor(48, 24, true)).toBe(
      encodeMarketplaceCursor(72)
    )
    expect(nextMarketplaceCursor(48, 24, false)).toBeNull()
    expect(nextMarketplaceCursor(MAX_MARKETPLACE_OFFSET, 24, true)).toBeNull()
    expect(nextMarketplaceCursor(MAX_MARKETPLACE_OFFSET - 24, 24, true)).toBe(
      encodeMarketplaceCursor(MAX_MARKETPLACE_OFFSET)
    )
  })
})

describe("isBookingLinkUsable", () => {
  const now = new Date("2026-09-09T12:00:00Z")
  const usable = {
    revokedAt: null,
    expiresAt: new Date("2026-09-10T12:00:00Z"),
    useCount: 0,
    maxUses: 1,
  }

  it("accepts a future unused link", () => {
    expect(isBookingLinkUsable(usable, now)).toBe(true)
  })

  it("rejects revoked, expired, and exhausted links", () => {
    expect(isBookingLinkUsable({ ...usable, revokedAt: now }, now)).toBe(false)
    expect(isBookingLinkUsable({ ...usable, expiresAt: now }, now)).toBe(false)
    expect(
      isBookingLinkUsable({ ...usable, useCount: 1, maxUses: 1 }, now)
    ).toBe(false)
  })
})

describe("marketplace card aggregates", () => {
  it("lists each way to meet once, in card order", () => {
    expect(orderSessionModes(["phone", "online", "phone"])).toEqual([
      "online",
      "phone",
    ])
    expect(orderSessionModes(["in_person", "online"])).toEqual([
      "online",
      "in_person",
    ])
  })

  it("drops unknown or missing ways to meet", () => {
    expect(orderSessionModes(null)).toEqual([])
    expect(orderSessionModes(["carrier_pigeon"])).toEqual([])
  })

  it("reads aggregate minutes as whole numbers or null", () => {
    expect(toMinutes("45")).toBe(45)
    expect(toMinutes(60)).toBe(60)
    expect(toMinutes(null)).toBeNull()
    expect(toMinutes("0")).toBeNull()
    expect(toMinutes("abc")).toBeNull()
  })
})
