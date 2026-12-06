import snapshot from "./github-snapshot.json"

export type Repository = {
  id: number
  name: string
  description: string | null
  html_url: string
  stargazers_count: number
  forks_count: number
  language: string | null
  topics: string[]
  homepage: string | null
  archived: boolean
  fork: boolean
  pushed_at: string | null
  created_at: string
}

const excluded = new Set(["papigecode", "history-commits-chetado", "github-achievements-lab"])
const descriptions: Record<string, [string, string]> = {
  "web-cv": ["Portfolio profesional en HTML, CSS y JavaScript, con animaciones GSAP.", "Professional portfolio in HTML, CSS and JavaScript, with GSAP animations."],
  "pablo-schefer-portfolio": ["Esta web: laboratorio de proyectos y experimentos con Next.js, React y TypeScript.", "This site: a lab for projects and experiments built with Next.js, React and TypeScript."],
  "duolingo-streak-keeper": ["Aplicación de Windows con detección visual y ajuste DPI. Incluye ejecutable y documentación, no el código fuente completo.", "Windows app with visual detection and DPI calibration. Includes the executable and documentation, not the complete source."],
  "kicord-doom-plugin": ["Adaptación de DOOM para Equicord/Vencord, con crédito a nexpID. Independiente del cliente KiCord.", "DOOM adaptation for Equicord/Vencord, crediting nexpID. Independent of the KiCord client."],
  "refind-ice": ["Tema para rEFInd con recursos 1080p/4K y un generador Python, inspirado en finn-term.", "rEFInd theme with 1080p/4K assets and a Python generator, inspired by finn-term."],
}
const sites: Record<string, string> = {
  "web-cv": "https://www.pabloschefer.com/",
  "pablo-schefer-portfolio": "https://papigegamer.com/",
}

export function selectRepositories(repositories: Repository[]) {
  return [...new Map(repositories.filter(repo => !excluded.has(repo.name.toLowerCase())).map(repo => [repo.id, repo])).values()]
    .sort((a, b) => (b.pushed_at ?? "").localeCompare(a.pushed_at ?? "") || a.name.localeCompare(b.name))
}
export const initialRepositories = selectRepositories(snapshot)
export const githubReposUrl = "https://api.github.com/users/PapiGECode/repos"
export function repositoryPage(page: number) {
  return githubReposUrl + "?type=owner&sort=pushed&per_page=100&page=" + page
}
export function normalizeRepositories(payload: unknown): Repository[] {
  if (!Array.isArray(payload)) throw new Error("Invalid GitHub catalog")
  return payload.filter(repo => repo && repo.private === false && repo.owner?.login?.toLowerCase() === "papigecode"
    && typeof repo.name === "string" && /^[\w.-]+$/.test(repo.name) && Number.isSafeInteger(repo.id))
    .map(repo => ({
      id: repo.id, name: repo.name, description: repo.description, html_url: "https://github.com/PapiGECode/" + repo.name,
      stargazers_count: repo.stargazers_count, forks_count: repo.forks_count, language: repo.language, topics: repo.topics ?? [],
      homepage: repo.homepage, archived: repo.archived, fork: repo.fork, pushed_at: repo.pushed_at, created_at: repo.created_at,
    }))
}
export function descriptionFor(repo: Repository, language: string) {
  return descriptions[repo.name.toLowerCase()]?.[language === "es" ? 0 : 1] || repo.description || (language === "es" ? "Repositorio público en GitHub." : "Public GitHub repository.")
}
export function siteFor(repo: Repository) {
  try {
    const url = new URL(sites[repo.name.toLowerCase()] ?? repo.homepage ?? "")
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password ? url.href : null
  } catch { return null }
}
