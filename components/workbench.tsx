"use client"

import { ExternalLink } from "lucide-react"
import { descriptionFor } from "@/lib/github-catalog"
import { useLanguage } from "./language-provider"
import { useRepositoryCatalog } from "./use-repository-catalog"

export function Workbench({ standalone = false }: { standalone?: boolean }) {
  const { language } = useLanguage()
  const es = language === "es"
  const { repositories, source } = useRepositoryCatalog()
  const recent = repositories.filter(repo => !repo.archived && repo.pushed_at).slice(0, standalone ? 8 : 4)
  const Heading = standalone ? "h1" : "h2"
  const format = new Intl.DateTimeFormat(es ? "es-ES" : "en", { dateStyle: "medium", timeZone: "UTC" })
  return (
    <section id="workbench" className="border-t border-border/30 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{es ? "GitHub · Actividad reciente" : "GitHub · Recent activity"}</p>
        <Heading className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{es ? "Mesa de desarrollo" : "Development workbench"}</Heading>
        <p className="mb-8 mt-4 max-w-xl text-muted-foreground">{es ? "Repositorios públicos no archivados, ordenados por su último push." : "Public, non-archived repositories ordered by their latest push."}</p>
        <div className="overflow-hidden rounded-xl border border-border bg-card/40">
          <div className="flex flex-wrap items-center gap-3 border-b border-border bg-secondary/40 p-4 font-mono text-xs">
            <span aria-hidden="true" className="tracking-widest text-primary">● ● ●</span>
            <span>~/PapiGECode/repos</span>
            <span className="ml-auto text-muted-foreground" role="status">{source === "github" ? "GitHub" : source === "loading" ? (es ? "Consultando…" : "Loading…") : (es ? "Copia de respaldo" : "Backup snapshot")}</span>
          </div>
          <ul className="divide-y divide-border/40">
            {recent.map(repo => <li key={repo.id}>
              <a className="flex flex-wrap items-center justify-between gap-3 p-5 hover:bg-secondary/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary" href={repo.html_url} target="_blank" rel="noreferrer">
                <div className="min-w-0 flex-1 basis-52">
                  <div className="flex items-center gap-2 font-mono text-sm"><span aria-hidden="true" className="text-primary">$</span><strong className="min-w-0 break-all">{repo.name}</strong><ExternalLink className="shrink-0 text-muted-foreground" size={14} aria-hidden="true" /></div>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{descriptionFor(repo, language)}</p>
                </div>
                <time dateTime={repo.pushed_at!} className="font-mono text-xs text-muted-foreground">{format.format(new Date(repo.pushed_at!))}</time>
              </a>
            </li>)}
          </ul>
          {!recent.length && <p className="p-5 text-sm text-muted-foreground">{es ? "No hay actividad pública disponible." : "No public activity available."}</p>}
        </div>
      </div>
    </section>
  )
}
