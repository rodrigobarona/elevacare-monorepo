import { unstable_cache } from "next/cache"
import {
  ListPublicExpertsQuerySchema,
  ListPublicExpertsResponseSchema,
} from "@eleva/api-client"
import { listPublicMarketplaceExperts } from "@eleva/db"
import { handlePublicGet, publicOptions } from "@/lib/public-marketplace"
import { secureJson } from "@/lib/security-headers"
import type { RoutePolicy } from "@/lib/route-policy"

export const ROUTE_POLICY = {
  auth: "public",
  rateLimit: true,
  botId: false,
} as const satisfies RoutePolicy

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function GET(request: Request) {
  return handlePublicGet(request, async (headers) => {
    const parsed = ListPublicExpertsQuerySchema.safeParse(
      Object.fromEntries(new URL(request.url).searchParams)
    )
    if (!parsed.success) {
      return secureJson(
        { error: "validation", issues: parsed.error.issues },
        { status: 422, headers }
      )
    }

    const { cursor, ...filters } = parsed.data
    const cacheKey = JSON.stringify(
      Object.entries(filters)
        .filter(([, value]) => value !== undefined)
        .sort(([a], [b]) => a.localeCompare(b))
    )
    const result = cursor
      ? await listPublicMarketplaceExperts(parsed.data)
      : await unstable_cache(
          () => listPublicMarketplaceExperts(parsed.data),
          // Versioned with the card shape: an entry cached before a field
          // was added must not fail the response schema after a deploy.
          ["public-experts:v2", cacheKey],
          { tags: ["public-experts"], revalidate: 60 }
        )()

    return secureJson(ListPublicExpertsResponseSchema.parse(result), {
      status: 200,
      headers,
    })
  })
}

export function OPTIONS(request: Request) {
  return publicOptions(request)
}
