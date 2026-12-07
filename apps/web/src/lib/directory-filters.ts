export const DIRECTORY_LANGUAGES = ["pt", "en", "es"] as const
export const DIRECTORY_MODES = ["online", "in_person", "phone"] as const
export const DIRECTORY_SORTS = ["relevance", "price", "rating"] as const

export type DirectoryLanguage = (typeof DIRECTORY_LANGUAGES)[number]
export type DirectoryMode = (typeof DIRECTORY_MODES)[number]
export type DirectorySort = (typeof DIRECTORY_SORTS)[number]

export type DirectoryFilters = {
  language?: DirectoryLanguage
  mode?: DirectoryMode
  sort?: DirectorySort
}

/** What a card carries that the filters match on. */
export type DirectoryFacet = {
  languages: readonly string[]
  modes: readonly string[]
  categorySlugs: readonly string[]
}

function pick<T extends string>(
  allowed: readonly T[],
  value: string | string[] | undefined
): T | undefined {
  const first = Array.isArray(value) ? value[0] : value
  return allowed.find((item) => item === first)
}

/** The directory's filters from its URL; unknown values are ignored. */
export function parseDirectoryFilters(search: {
  language?: string | string[]
  mode?: string | string[]
  sort?: string | string[]
}): DirectoryFilters {
  return {
    language: pick(DIRECTORY_LANGUAGES, search.language),
    mode: pick(DIRECTORY_MODES, search.mode),
    sort: pick(DIRECTORY_SORTS, search.sort),
  }
}

/** A directory URL for these filters; "relevance" is the default order. */
export function directoryHref(
  basePath: string,
  filters: DirectoryFilters & { cursor?: string }
): string {
  const params = new URLSearchParams()
  if (filters.language) params.set("language", filters.language)
  if (filters.mode) params.set("mode", filters.mode)
  if (filters.sort && filters.sort !== "relevance") {
    params.set("sort", filters.sort)
  }
  if (filters.cursor) params.set("cursor", filters.cursor)
  const qs = params.toString()
  return qs ? `${basePath}?${qs}` : basePath
}

/**
 * How many experts the filters would show, counted from the whole
 * directory (the same rules the API applies), for the sheet's live
 * "Show N experts".
 */
export function countDirectoryMatches(
  facets: readonly DirectoryFacet[],
  filters: DirectoryFilters & { category?: string }
): number {
  return facets.filter(
    (facet) =>
      (!filters.category || facet.categorySlugs.includes(filters.category)) &&
      (!filters.language || facet.languages.includes(filters.language)) &&
      (!filters.mode || facet.modes.includes(filters.mode))
  ).length
}
