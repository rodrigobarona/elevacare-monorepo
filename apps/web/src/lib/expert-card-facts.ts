/** Languages the site names, in the order a card lists them. */
const CARD_LANGUAGES = ["pt", "en", "es"] as const

export type CardLanguage = (typeof CARD_LANGUAGES)[number]

/** The expert's languages the site can name, in her order, each once. */
export function cardLanguages(languages: readonly string[]): CardLanguage[] {
  const out: CardLanguage[] = []
  for (const code of languages) {
    const known = CARD_LANGUAGES.find((item) => item === code.toLowerCase())
    if (known && !out.includes(known)) out.push(known)
  }
  return out
}

/** Session length for a card: one length, a range, or nothing known. */
export function cardDuration(expert: {
  minDurationMinutes: number | null
  maxDurationMinutes: number | null
}): { min: number; max: number } | null {
  const min = expert.minDurationMinutes ?? expert.maxDurationMinutes
  const max = expert.maxDurationMinutes ?? expert.minDurationMinutes
  if (min == null || max == null) return null
  return { min: Math.min(min, max), max: Math.max(min, max) }
}
