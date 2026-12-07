const CURRENCY_LOCALES: Record<string, string> = {
  pt: "pt-PT",
  es: "es-ES",
  en: "en-IE",
}

/** A euro amount. `whole` drops the cents of a round example figure. */
export function formatEur(
  cents: number,
  locale: string,
  { whole = false }: { whole?: boolean } = {}
): string {
  return new Intl.NumberFormat(CURRENCY_LOCALES[locale] ?? locale, {
    style: "currency",
    currency: "EUR",
    ...(whole ? { maximumFractionDigits: 0 } : {}),
  }).format(cents / 100)
}
