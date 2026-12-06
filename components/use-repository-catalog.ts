"use client"

import { useEffect, useState } from "react"
import { initialRepositories, normalizeRepositories, repositoryPage, selectRepositories } from "@/lib/github-catalog"
import type { Repository } from "@/lib/github-catalog"

async function fetchCatalog() {
  try {
    const response = await fetch("/api/github/repos", { signal: AbortSignal.timeout(8000) })
    if (!response.ok) throw new Error("Catalog unavailable")
    const data = await response.json()
    if (!Array.isArray(data.repositories) || data.repositories.some((repo: Repository) => !("pushed_at" in repo))) throw new Error("Outdated catalog")
    return selectRepositories(data.repositories)
  } catch {
    const rows: Repository[] = []
    for (let page = 1; ; page++) {
      const response = await fetch(repositoryPage(page), { signal: AbortSignal.timeout(6000) })
      if (!response.ok) throw new Error("GitHub unavailable")
      const data = await response.json()
      rows.push(...normalizeRepositories(data))
      if (data.length < 100) return selectRepositories(rows)
    }
  }
}

let pending: Promise<Repository[]> | undefined
let refreshed = 0

export function useRepositoryCatalog() {
  const [catalog, setCatalog] = useState({ repositories: initialRepositories, source: "loading" })
  useEffect(() => {
    let active = true
    if (!pending || Date.now() - refreshed >= 900_000) {
      refreshed = Date.now()
      pending = fetchCatalog()
    }
    pending.then(
      repositories => { if (active) setCatalog({ repositories, source: "github" }) },
      () => { if (active) setCatalog({ repositories: initialRepositories, source: "snapshot" }) },
    )
    return () => { active = false }
  }, [])
  return catalog
}
