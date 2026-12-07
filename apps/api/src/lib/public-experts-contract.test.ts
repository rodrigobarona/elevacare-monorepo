import { describe, expect, it } from "vitest"
import {
  ListPublicExpertsQuerySchema,
  ListPublicExpertsResponseSchema,
} from "@eleva/api-client"
import { generateOpenApiSpec } from "./openapi"

const card = {
  username: "example",
  displayName: "Example Expert",
  headline: null,
  avatarUrl: null,
  languages: ["pt", "en"],
  serviceCountries: ["PT"],
  categorySlugs: ["nutrition"],
  minPriceCents: 6000,
  modes: ["online", "in_person"],
  minDurationMinutes: 30,
  maxDurationMinutes: 60,
  topExpertActive: false,
}

describe("GET /public/experts contract", () => {
  it("accepts a way-to-meet filter beside language", () => {
    expect(
      ListPublicExpertsQuerySchema.parse({ language: "en", mode: "in_person" })
    ).toEqual({ language: "en", mode: "in_person" })
  })

  it("rejects an unknown way to meet", () => {
    expect(
      ListPublicExpertsQuerySchema.safeParse({ mode: "carrier_pigeon" }).success
    ).toBe(false)
  })

  it("returns ways to meet and session length on each card", () => {
    expect(
      ListPublicExpertsResponseSchema.parse({
        experts: [card],
        nextCursor: null,
      }).experts[0]
    ).toMatchObject({
      modes: ["online", "in_person"],
      minDurationMinutes: 30,
      maxDurationMinutes: 60,
    })
    expect(
      ListPublicExpertsResponseSchema.safeParse({
        experts: [{ ...card, modes: undefined }],
        nextCursor: null,
      }).success
    ).toBe(false)
  })

  it("documents the filter and the new card fields in OpenAPI", () => {
    const spec = generateOpenApiSpec()
    const get = spec.paths?.["/public/experts"]?.get
    const names = (get?.parameters ?? []).map((param) =>
      "name" in param ? param.name : null
    )
    expect(names).toEqual(expect.arrayContaining(["language", "mode"]))
    expect(JSON.stringify(spec)).toContain("minDurationMinutes")
  })
})
