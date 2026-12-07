import { describe, expect, it } from "vitest"
import { cardDuration, cardLanguages } from "./expert-card-facts"

describe("cardLanguages", () => {
  it("keeps known languages once, in the expert's order", () => {
    expect(cardLanguages(["en", "pt", "EN", "fr"])).toEqual(["en", "pt"])
  })
})

describe("cardDuration", () => {
  it("reads one length or a range", () => {
    expect(
      cardDuration({ minDurationMinutes: 50, maxDurationMinutes: 50 })
    ).toEqual({ min: 50, max: 50 })
    expect(
      cardDuration({ minDurationMinutes: 15, maxDurationMinutes: 60 })
    ).toEqual({ min: 15, max: 60 })
  })

  it("is null when no session is bookable", () => {
    expect(
      cardDuration({ minDurationMinutes: null, maxDurationMinutes: null })
    ).toBeNull()
  })
})
