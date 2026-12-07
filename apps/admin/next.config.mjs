import { env } from "node:process"
import createNextIntlPlugin from "next-intl/plugin"
import { resolveAllowedDevOrigins } from "@eleva/config/next-dev"

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts")

const allowedOrigins = []
const adminUrl = env.ADMIN_URL || env.NEXT_PUBLIC_ADMIN_URL
if (adminUrl) {
  for (const raw of adminUrl.split(",")) {
    try {
      allowedOrigins.push(new URL(raw.trim()).host)
    } catch {
      // invalid URL segment, skip
    }
  }
}

const allowedDevOrigins = resolveAllowedDevOrigins(env)

/** @type {import('next').NextConfig} */
const nextConfig = {
  // No `X-Powered-By: Next.js`: it only tells scanners what to try.
  poweredByHeader: false,
  allowedDevOrigins,
  skipTrailingSlashRedirect: true,
  experimental: {
    serverActions: {
      allowedOrigins,
    },
  },
  transpilePackages: [
    "@eleva/api-client",
    "@eleva/auth",
    "@eleva/billing",
    "@eleva/config",
    "@eleva/dashboard",
    "@eleva/db",
    "@eleva/observability",
    "@eleva/ui",
  ],
}

export default withNextIntl(nextConfig)
