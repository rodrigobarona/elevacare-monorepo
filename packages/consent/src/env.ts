/** Public Inth hosted runtime (org `eleva`, project `eleva-care`). */
export const DEFAULT_C15T_BACKEND_URL = "https://eleva-care-eleva.inth.app"

/** Inth hosted c15t runtime set for this deployment, if any. */
export function getC15tBackendUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_C15T_BACKEND_URL?.trim()
  return raw || undefined
}

/**
 * The backend the banner uses: the configured one, else Eleva's public Inth
 * project. `defineConsentConfig` and `ConsentGate` share this, so the gate
 * can never treat consent as "not set up" while the banner is showing.
 */
export function resolveC15tBackendUrl(): string {
  return getC15tBackendUrl() ?? DEFAULT_C15T_BACKEND_URL
}

/**
 * Local development only: `NEXT_PUBLIC_ELEVA_CONSENT_GATE_BYPASS=1` renders
 * gated embeds without asking. Ignored in any production build, so a missing
 * or wrong variable can only ever block an embed, never load one.
 */
export function isConsentGateBypassed(): boolean {
  return (
    process.env.NODE_ENV !== "production" &&
    process.env.NEXT_PUBLIC_ELEVA_CONSENT_GATE_BYPASS === "1"
  )
}

/**
 * True whenever the consent runtime runs, which is always (the banner falls
 * back to the default backend), unless the explicit local bypass is on.
 */
export function isConsentRuntimeConfigured(): boolean {
  return !isConsentGateBypassed() && Boolean(resolveC15tBackendUrl())
}
