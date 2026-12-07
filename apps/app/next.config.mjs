import { C15T_TRANSPILE_PACKAGES } from "@eleva/consent/c15t-transpile-packages"
import { withElevaConsentManifest } from "@eleva/consent/with-consent-manifest"
import { env } from "node:process"
import createNextIntlPlugin from "next-intl/plugin"
import {
  resolveAllowedDevOrigins,
  resolveServerActionAllowedOrigins,
  resolveZoneAssetPrefix,
} from "@eleva/config/next-dev"

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts")

const allowedOrigins = resolveServerActionAllowedOrigins(env)
const allowedDevOrigins = resolveAllowedDevOrigins(env)

/** @type {import('next').NextConfig} */
const nextConfig = {
  // No `X-Powered-By: Next.js`: it only tells scanners what to try.
  poweredByHeader: false,
  allowedDevOrigins,
  // Org-slug routes under /[orgSlug]/* are rewritten from the gateway (apps/web).
  skipTrailingSlashRedirect: true,
  experimental: {
    serverActions: {
      allowedOrigins,
    },
  },
  transpilePackages: [
    "@eleva/api-client",
    "@eleva/audit",
    "@eleva/auth",
    "@eleva/calendar",
    "@eleva/config",
    "@eleva/dashboard",
    "@eleva/db",
    "@eleva/encryption",
    "@eleva/flags",
    "@eleva/observability",
    "@eleva/ui",
    "@eleva/workflows",
    ...C15T_TRANSPILE_PACKAGES,
  ],
  assetPrefix: resolveZoneAssetPrefix("app", env.APP_ASSET_PREFIX, env),
}

/** @type {import('next').NextConfig} */
const config = withElevaConsentManifest(withNextIntl(nextConfig))

export default config
