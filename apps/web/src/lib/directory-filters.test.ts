import { describe, expect, it } from "vitest"
import {
  countDirectoryMatches,
  directoryHref,
  parseDirectoryFilters,
} from "./directory-filters"

const facets = [
  {
    languages: ["pt", "en"],
    modes: ["online", "in_person"],
    categorySlugs: ["physiotherapy"],
  },
  { languages: ["pt", "es"], modes: ["online"], categorySlugs: ["psychology"] },
  { languages: ["en"], modes: ["phone"], categorySlugs: ["physiotherapy"] },
]

describe("parseDirectoryFilters", () => {
  it("keeps known values and drops the rest", () => {
    expect(
      parseDirectoryFilters({
        language: "en",
        mode: "in_person",
        sort: "price",
      })
    ).toEqual({ language: "en", mode: "in_person", sort: "price" })
    expect(
      parseDirectoryFilters({ language: "fr", mode: ["walk", "online"] })
    ).toEqual({ language: undefined, mode: undefined, sort: undefined })
  })
})

describe("directoryHref", () => {
  it("writes only the filters that are set", () => {
    expect(directoryHref("/experts", {})).toBe("/experts")
    expect(
      directoryHref("/experts/physiotherapy", {
        language: "pt",
        mode: "online",
        sort: "relevance",
      })
    ).toBe("/experts/physiotherapy?language=pt&mode=online")
  })
})

describe("countDirectoryMatches", () => {
  it("counts experts matching every filter, like the API", () => {
    expect(countDirectoryMatches(facets, {})).toBe(3)
    expect(countDirectoryMatches(facets, { language: "pt" })).toBe(2)
    expect(
      countDirectoryMatches(facets, { language: "pt", mode: "in_person" })
    ).toBe(1)
    expect(
      countDirectoryMatches(facets, {
        category: "physiotherapy",
        mode: "online",
      })
    ).toBe(1)
    expect(
      countDirectoryMatches(facets, { mode: "phone", language: "es" })
    ).toBe(0)
  })
})
