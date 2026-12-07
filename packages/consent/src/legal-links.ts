/** Which c15t legal links the banner and dialog show, in this order. */
export const CONSENT_LEGAL_LINK_KEYS: ("cookiePolicy" | "privacyPolicy")[] = [
  "cookiePolicy",
  "privacyPolicy",
]

/**
 * Cookie policy and privacy notice on the gateway, in the visitor's
 * language (`en` has no prefix, as in apps/web routing). Opened in the same
 * tab: they are Eleva pages, and the banner stays until a choice is made.
 */
export function consentLegalLinks(gatewayUrl: string, language: string) {
  const base = gatewayUrl.replace(/\/+$/, "")
  const prefix = language === "pt" || language === "es" ? `/${language}` : ""
  return {
    cookiePolicy: {
      href: `${base}${prefix}/legal/cookies`,
      target: "_self" as const,
    },
    privacyPolicy: {
      href: `${base}${prefix}/legal/privacy`,
      target: "_self" as const,
    },
  }
}
