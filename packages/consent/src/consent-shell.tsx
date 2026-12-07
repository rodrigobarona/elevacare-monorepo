import { resolveGatewayUrl } from "@eleva/config/env"
import { cookieName, defaultLocale, isLocale } from "@eleva/config/i18n"
import { ConsentTheme } from "c15t/next"
import { cookies } from "next/headers"
import type { ReactNode } from "react"

import { ConsentChrome } from "./consent-chrome"
import { consentLegalLinks } from "./legal-links"
import { elevaConsentTheme } from "./eleva-theme"
import { ConsentRoot, resolveConsent } from "./next"
import { ConsentAvailableProvider } from "./open-cookie-settings"

/** Wrap root layout children + mount banner/dialog (server component). */
export async function ConsentShell({ children }: { children: ReactNode }) {
  const cookieStore = await cookies()
  const rawLocale = cookieStore.get(cookieName)?.value
  const language = rawLocale && isLocale(rawLocale) ? rawLocale : defaultLocale

  const testCountry =
    process.env.NODE_ENV !== "production"
      ? process.env.ELEVA_CONSENT_TEST_COUNTRY?.trim()
      : undefined

  // Absolute gateway URLs: the banner shows in every zone, and only the
  // gateway (apps/web) serves the legal pages. The configured gateway
  // (`NEXT_PUBLIC_APP_URL`, else eleva.care), never the request host: on
  // account.eleva.care or another local port `/legal/*` does not exist.
  const gateway = resolveGatewayUrl()

  return (
    <>
      <ConsentTheme theme={elevaConsentTheme} />
      <ConsentRoot
        options={{ legalLinks: consentLegalLinks(gateway, language) }}
        state={resolveConsent({
          language,
          ...(testCountry ? { country: testCountry } : {}),
        })}
      >
        <ConsentAvailableProvider>{children}</ConsentAvailableProvider>
        <ConsentChrome />
      </ConsentRoot>
    </>
  )
}
