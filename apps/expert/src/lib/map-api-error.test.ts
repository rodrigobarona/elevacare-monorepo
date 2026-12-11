import { describe, expect, it } from "vitest"
import { ApiClientError } from "@eleva/api-client"
import { mapExpertApiError, seatLimitDetails } from "./map-api-error"

function seatRefusal(body: Record<string, unknown>): ApiClientError {
  return new ApiClientError(409, {
    error: "SEAT_LIMIT_REACHED",
    code: "SEAT_LIMIT_REACHED",
    message: "This clinic's plan includes 5 experts with published services.",
    ...body,
  } as ConstructorParameters<typeof ApiClientError>[1])
}

describe("seat-limit refusals", () => {
  it("map to the seat-limit message", () => {
    const err = seatRefusal({ cap: 5, plan: "clinic_starter" })
    expect(mapExpertApiError(err, "toggle-failed")).toBe("seat-limit-reached")
  })

  it("carry the clinic's plan and seat count", () => {
    expect(
      seatLimitDetails(seatRefusal({ cap: 20, plan: "clinic_growth" }))
    ).toEqual({ plan: "clinic_growth", cap: 20 })
  })

  it("give no details for an unknown plan or a missing count", () => {
    expect(
      seatLimitDetails(seatRefusal({ cap: 5, plan: "enterprise" }))
    ).toBeUndefined()
    expect(
      seatLimitDetails(seatRefusal({ plan: "clinic_starter" }))
    ).toBeUndefined()
  })

  it("give no details for another refusal", () => {
    const err = new ApiClientError(409, {
      error: "CONNECT_INCOMPLETE",
      message: "Payments are not set up yet.",
    } as ConstructorParameters<typeof ApiClientError>[1])
    expect(seatLimitDetails(err)).toBeUndefined()
  })
})
