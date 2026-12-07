"use client"

import { ConsentGate as C15tConsentGate } from "c15t/next"
import type { ReactNode } from "react"
import { consentGateProviderLine } from "./consent-i18n"
import { isConsentRuntimeConfigured } from "./env"
import { useConsentAvailable } from "./open-cookie-settings"

export type ConsentCategory =
  | "necessary"
  | "measurement"
  | "marketing"
  | "functionality"
  | "experience"

type Props = {
  category: ConsentCategory
  children: ReactNode
  /**
   * Who serves the embed (e.g. "Beehiiv", "YouTube", "Spotify"). Named in
   * the placeholder so the visitor knows whose content, and cookies, they
   * are allowing.
   */
  provider?: string
  /** Page locale for the placeholder copy (`en`, `pt`, `es`). */
  locale?: string
  /** Replaces the Eleva placeholder while the category is not allowed. */
  placeholder?: ReactNode
}

function ProviderPlaceholder({
  category,
  provider,
  locale,
  withButton,
}: {
  category: ConsentCategory
  provider?: string
  locale?: string
  withButton: boolean
}) {
  return (
    <C15tConsentGate.Root data-provider={provider}>
      <C15tConsentGate.Title category={category} />
      {provider ? (
        <p data-testid="consent-gate-provider">
          {consentGateProviderLine(locale, provider)}
        </p>
      ) : null}
      {withButton ? <C15tConsentGate.Button category={category} /> : null}
    </C15tConsentGate.Root>
  )
}

/**
 * Blocks optional embeds until the visitor opts in. Fails closed: it shows
 * the placeholder whenever consent cannot be confirmed, including outside
 * `ConsentShell`. Only the explicit local-dev bypass
 * (`NEXT_PUBLIC_ELEVA_CONSENT_GATE_BYPASS=1`, never in production) skips it.
 */
export function ConsentGate({
  category,
  children,
  provider,
  locale,
  placeholder,
}: Props) {
  const available = useConsentAvailable()
  if (category === "necessary" || !isConsentRuntimeConfigured()) {
    return children
  }
  if (!available) {
    // No c15t kernel on this page: nothing can grant consent, so never load.
    return (
      placeholder ?? (
        <p data-testid="consent-gate-placeholder" data-provider={provider}>
          {provider ? consentGateProviderLine(locale, provider) : null}
        </p>
      )
    )
  }

  return (
    <C15tConsentGate
      category={category}
      placeholder={
        placeholder ?? (
          <ProviderPlaceholder
            category={category}
            provider={provider}
            locale={locale}
            withButton
          />
        )
      }
    >
      {children}
    </C15tConsentGate>
  )
}
