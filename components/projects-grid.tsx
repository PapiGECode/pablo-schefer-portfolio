"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, ExternalLink, Github, Sparkles, Star } from "lucide-react"
import { descriptionFor, siteFor } from "@/lib/github-catalog"
import { useLanguage } from "./language-provider"
import { useRepositoryCatalog } from "./use-repository-catalog"

const pageSize = 3

export function ProjectsGrid({ standalone = false }: { standalone?: boolean }) {
  const { language } = useLanguage()
  const es = language === "es"
  const { repositories, source } = useRepositoryCatalog()
  const [filter, setFilter] = useState("all")
  const [page, setPage] = useState(0)
  const projects = [
    { key: "featured:kicord", repo: null, archived: false },
    ...repositories.map(repo => ({ key: `repo:${repo.id}`, repo, archived: repo.archived })),
  ]
  const filters = [
    { key: "all", label: es ? "Todos" : "All", matches: () => true },
    { key: "active", label: es ? "Activos" : "Active", matches: (repo: typeof projects[number]) => !repo.archived },
    { key: "archived", label: es ? "Archivados" : "Archived", matches: (repo: typeof projects[number]) => repo.archived },
  ]
  const results = projects.filter(filters.find(item => item.key === filter)!.matches)
  const pages = Math.max(1, Math.ceil(results.length / pageSize))
  const current = Math.min(page, pages - 1)
  const visible = results.slice(current * pageSize, (current + 1) * pageSize)
  const Heading = standalone ? "h1" : "h2"
  const button = "inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-3 font-mono text-xs hover:border-primary focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40"

  return (
    <section id="projects" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">GitHub · {es ? "catálogo de proyectos" : "project catalog"}</p>
        <Heading className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{es ? "Proyectos de programación" : "Programming projects"}</Heading>
        <div className="mb-8 mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            <a className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline" href="https://github.com/PapiGECode" target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" />{es ? "GitHub Developer Program · Miembro" : "GitHub Developer Program · Member"}</a>
            <span className="self-center text-muted-foreground" role="status">{source === "github" ? (es ? "Sincronizado con GitHub" : "Synced with GitHub") : source === "loading" ? (es ? "Consultando GitHub…" : "Checking GitHub…") : (es ? "Última copia disponible" : "Latest available snapshot")}</span>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={es ? "Filtrar proyectos" : "Filter projects"}>
            {filters.map(item => (
              <button type="button" className={button + (filter === item.key ? " border-primary bg-primary/10 text-primary" : "")} key={item.key}
                aria-pressed={filter === item.key} onClick={() => { setFilter(item.key); setPage(0) }}>
                {item.label} <span className="tabular-nums opacity-75">{projects.filter(item.matches).length}</span>
              </button>
            ))}
          </div>
        </div>
        <div id="repository-page" key={filter + ":" + current} className="repo-page-enter grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(({ key, repo }) => {
            if (!repo) return (
              <article key={key} className="flex min-w-0 flex-col rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/10 to-card/40 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-primary">
                  <span className="inline-flex items-center gap-2"><Sparkles size={14} aria-hidden="true" />{es ? "Destacado" : "Featured"}</span>
                  <span>{es ? "Fundador" : "Founder"}</span>
                </div>
                <h3 className="mb-2 mt-4 text-lg font-bold tracking-tight">KiCord</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{es ? "Cliente modificado de Discord de código cerrado, centrado en personalización y plugins." : "A closed-source modified Discord client focused on customization and plugins."}</p>
                <div className="mb-4 font-mono text-xs text-muted-foreground">Discord · {es ? "Código cerrado" : "Closed source"}</div>
                <div className="mt-auto border-t border-border/60 pt-1 font-mono text-xs">
                  <a className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline" href="https://www.kicord.es/es" target="_blank" rel="noreferrer"><ExternalLink size={14} aria-hidden="true" />{es ? "Visitar KiCord" : "Visit KiCord"}</a>
                </div>
              </article>
            )
            const site = siteFor(repo)
            return <article key={key} className="flex min-w-0 flex-col rounded-2xl border border-border/60 bg-card/40 p-5 transition-colors hover:border-primary/40 sm:p-6">
              <div className="flex flex-wrap justify-between gap-2 font-mono text-xs text-muted-foreground">
                <span>{repo.created_at?.slice(0, 4)}</span>
                <span className={repo.archived ? "" : "text-primary"}>{repo.archived ? (es ? "Archivado" : "Archived") : (es ? "Activo" : "Active")}</span>
              </div>
              <h3 className="mb-2 mt-4 break-words text-lg font-bold tracking-tight">{repo.name}</h3>
              <p className="mb-4 line-clamp-3 break-words text-sm leading-relaxed text-muted-foreground">{descriptionFor(repo, language)}</p>
              <div className="mb-4 flex flex-wrap gap-2 font-mono text-xs">
                {[...new Set([repo.language, ...repo.topics].filter(Boolean))].slice(0, 4).map(tag => <span className="max-w-full break-all rounded border border-border bg-secondary/60 px-2 py-1" key={tag}>{tag}</span>)}
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-border/60 pt-1 font-mono text-xs">
                <a className="inline-flex min-h-11 items-center gap-1.5 hover:text-primary" href={repo.html_url} target="_blank" rel="noreferrer"><Github size={15} aria-hidden="true" />{es ? "Código" : "Source"}</a>
                {site && <a className="inline-flex min-h-11 items-center gap-1.5 text-primary hover:underline" href={site} target="_blank" rel="noreferrer"><ExternalLink size={14} aria-hidden="true" />{es ? "Visitar" : "Visit"}</a>}
                <span className="ml-auto inline-flex items-center gap-1.5 text-muted-foreground" aria-label={repo.stargazers_count + (es ? " estrellas" : " stars")}><Star size={14} aria-hidden="true" />{repo.stargazers_count}</span>
              </div>
            </article>
          })}
        </div>
        {!results.length && <p className="rounded-xl border border-border p-6 text-sm text-muted-foreground">{es ? "No hay proyectos en este filtro." : "No projects match this filter."}</p>}
        {pages > 1 && <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <button type="button" className={button} aria-controls="repository-page" disabled={current === 0} onClick={() => setPage(current - 1)}><ArrowLeft size={16} aria-hidden="true" />{es ? "Anterior" : "Previous"}</button>
          <p aria-live="polite" className="font-mono text-xs text-muted-foreground">{es ? "Página" : "Page"} {current + 1} / {pages}</p>
          <button type="button" className={button} aria-controls="repository-page" disabled={current === pages - 1} onClick={() => setPage(current + 1)}>{es ? "Siguiente" : "Next"}<ArrowRight size={16} aria-hidden="true" /></button>
        </div>}
      </div>
    </section>
  )
}
