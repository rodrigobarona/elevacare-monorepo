import { describe, expect, it, vi } from "vitest"

vi.mock("@eleva/db", () => ({
  listBillableSeatUserIds: vi.fn(),
  main: {},
  withOrgContext: vi.fn(),
}))

const { largerClinicPlan } = await import("./seat-cap")

describe("largerClinicPlan", () => {
  it("offers Growth and its 20 seats from Starter", () => {
    expect(largerClinicPlan("clinic_starter")).toEqual({
      tier: "clinic_growth",
      cap: 20,
    })
  })

  it("offers no published plan from Growth, the largest", () => {
    expect(largerClinicPlan("clinic_growth")).toBeNull()
  })
})
