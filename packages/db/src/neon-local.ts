/**
 * Neon's driver against a plain Postgres, through Neon's local proxy.
 *
 * `@neondatabase/serverless` speaks HTTP and WebSocket, not Postgres' own
 * protocol, so a plain Postgres needs Neon's proxy in front of it (Neon's
 * docs: "Developing locally with the Neon serverless driver", which points
 * to `ghcr.io/timowilhelm/local-neon-http-proxy`). CI runs one proxy per
 * database and names them in `NEON_LOCAL_PROXY_HOSTS`:
 *
 *   NEON_LOCAL_PROXY_HOSTS=db.localtest.me:4444,audit.localtest.me:4445
 *
 * A connection string whose host is one of those goes to that proxy over
 * plain HTTP and WebSocket; every other host keeps the driver's defaults.
 * Unset, this does nothing, and it never acts on Vercel's production.
 *
 * Imported for its effect by every module here that opens a connection,
 * so it has run before the first query.
 */
import { neonConfig } from "@neondatabase/serverless"

/** `host:port` pairs, comma separated. Anything malformed is refused. */
export function parseLocalProxyHosts(
  value: string | undefined
): Map<string, number> {
  const hosts = new Map<string, number>()
  for (const entry of (value ?? "").split(",")) {
    const trimmed = entry.trim()
    if (!trimmed) continue
    const match = /^([a-z0-9.-]+):(\d{2,5})$/i.exec(trimmed)
    if (!match) {
      throw new Error(`[neon-local] not host:port: "${trimmed}"`)
    }
    hosts.set(match[1]!.toLowerCase(), Number(match[2]))
  }
  return hosts
}

type FetchEndpoint = (host: string, port: number | string) => string
type WsProxy = (host: string, port: number | string) => string

/**
 * The driver settings for those hosts, falling back to the given defaults
 * for any other host. Kept apart from `neonConfig` so it can be tested.
 */
export function localProxySettings(
  hosts: Map<string, number>,
  defaults: {
    fetchEndpoint?: FetchEndpoint | string
    wsProxy?: WsProxy | string
  }
) {
  const fetchEndpoint: FetchEndpoint = (host, port) => {
    const local = hosts.get(host.toLowerCase())
    if (local) return `http://${host}:${local}/sql`
    const fallback = defaults.fetchEndpoint
    if (typeof fallback === "function") return fallback(host, port)
    return fallback ?? `https://${host}/sql`
  }
  const wsProxy: WsProxy = (host, port) => {
    const local = hosts.get(host.toLowerCase())
    // The local proxy serves WebSockets at /v1 (its README); Neon at /v2.
    if (local) return `${host}:${local}/v1`
    const fallback = defaults.wsProxy
    if (typeof fallback === "function") return fallback(host, port)
    return fallback ?? `${host}/v2`
  }
  return { fetchEndpoint, wsProxy }
}

/** Points the driver at the local proxies, when there are any. */
export function configureLocalNeonProxy(
  env: Record<string, string | undefined> = process.env
): boolean {
  if (env.VERCEL_ENV === "production") return false
  const hosts = parseLocalProxyHosts(env.NEON_LOCAL_PROXY_HOSTS)
  if (hosts.size === 0) return false
  const settings = localProxySettings(hosts, {
    fetchEndpoint: neonConfig.fetchEndpoint as FetchEndpoint | string,
    wsProxy: neonConfig.wsProxy as WsProxy | string | undefined,
  })
  neonConfig.fetchEndpoint = settings.fetchEndpoint
  neonConfig.wsProxy = settings.wsProxy
  // The proxies speak plain ws:// and http://; only they are reached here.
  neonConfig.useSecureWebSocket = false
  neonConfig.pipelineConnect = false
  return true
}

configureLocalNeonProxy()
