/** @type {import('next').NextConfig} */
const nextConfig = {
  // No `X-Powered-By: Next.js`: it only tells scanners what to try.
  poweredByHeader: false,
  // ADR-014 (revised): apps/api runs on the api.eleva.care subdomain
  // (separate subdomain, NOT a path prefix). No basePath; no rewrite from
  // the gateway. Session cookies share the .eleva.care scope; CORS handles
  // cross-origin calls from the gateway / app zones.
  assetPrefix: process.env.API_ASSET_PREFIX || undefined,
  transpilePackages: [
    "@eleva/ai",
    "@eleva/audit",
    "@eleva/auth",
    "@eleva/billing",
    "@eleva/config",
    "@eleva/db",
    "@eleva/editor",
    "@eleva/encryption",
    "@eleva/flags",
    "@eleva/notifications",
    "@eleva/observability",
    "@eleva/storage",
    "@eleva/workflows",
  ],
}

export default nextConfig
