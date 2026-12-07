import { describe, expect, it } from "vitest"
import { consentGateProviderLine, consentI18n } from "./consent-i18n"
import { CONSENT_LEGAL_LINK_KEYS, consentLegalLinks } from "./legal-links"

describe("consentLegalLinks", () => {
  it("points at the gateway legal pages in the visitor's language", () => {
    expect(consentLegalLinks("https://eleva.care/", "en")).toEqual({
      cookiePolicy: {
        href: "https://eleva.care/legal/cookies",
        target: "_self",
      },
      privacyPolicy: {
        href: "https://eleva.care/legal/privacy",
        target: "_self",
      },
    })
    expect(
      consentLegalLinks("https://dev.eleva.care", "pt").cookiePolicy.href
    ).toBe("https://dev.eleva.care/pt/legal/cookies")
    expect(
      consentLegalLinks("https://eleva.care", "es").privacyPolicy.href
    ).toBe("https://eleva.care/es/legal/privacy")
  })

  it("has a label for every shown link in every locale", () => {
    for (const messages of Object.values(consentI18n.messages)) {
      for (const key of CONSENT_LEGAL_LINK_KEYS) {
        expect(messages.legalLinks[key]).toBeTruthy()
      }
    }
  })
})

describe("consentGateProviderLine", () => {
  it("names the provider in the page locale", () => {
    expect(consentGateProviderLine("en", "Beehiiv")).toContain("Beehiiv")
    expect(consentGateProviderLine("pt", "YouTube")).toMatch(
      /^Este conteúdo é fornecido por YouTube/
    )
    expect(consentGateProviderLine("es", "Spotify")).toMatch(
      /^Este contenido lo ofrece Spotify/
    )
    expect(consentGateProviderLine(undefined, "Beehiiv")).toMatch(
      /^This is provided by Beehiiv/
    )
    expect(consentGateProviderLine("pt")).toMatch(/cookies opcionais/)
  })
})
