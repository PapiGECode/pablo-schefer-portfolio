import { normalizeRepositories, repositoryPage, selectRepositories } from "../../lib/github-catalog"
import type { Repository } from "../../lib/github-catalog"

export type WorkerContext = { waitUntil(task: Promise<unknown>): void }

export async function GET(request: Request, ctx: WorkerContext, token?: string) {
  const cache = (caches as CacheStorage & { default: Cache }).default
  const key = new Request(new URL("/api/github/repos?schema=2", request.url))
  const cached = await cache.match(key)
  if (cached) return cached
  try {
    const rows: Repository[] = []
    const headers: Record<string, string> = {
      "User-Agent": "PapiGECode-Cloudflare",
      Accept: "application/vnd.github+json",
    }
    if (token) headers.Authorization = "Bearer " + token
    for (let page = 1; ; page++) {
      const response = await fetch(repositoryPage(page), { headers, signal: AbortSignal.timeout(6000) })
      if (!response.ok) throw new Error("GitHub unavailable")
      const payload = await response.json() as unknown[]
      rows.push(...normalizeRepositories(payload))
      if (payload.length < 100) break
    }
    const result = Response.json({ repositories: selectRepositories(rows) }, {
      headers: { "Cache-Control": "public, max-age=900" },
    })
    ctx.waitUntil(cache.put(key, result.clone()).catch(() => undefined))
    return result
  } catch {
    return Response.json({ error: "GitHub unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } })
  }
}
