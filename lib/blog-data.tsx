export interface BlogPost {
  id: number
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  category: string
  tags: string[]
  author: { name: string; avatar: string; role: string }
  featured: boolean
  color: string
}

const author = {
  name: "Pablo Schefer Orduña",
  avatar: "/pablo-avatar.gif",
  role: "Full-Stack Developer & OSS Maintainer",
}

export const blogPosts: BlogPost[] = [
  {
    id: 7,
    slug: "kicord-proyectos-y-comunidades",
    title: "KiCord, proyectos y comunidades",
    excerpt: "Por qué KiCord tiene su propia ficha y cómo separo los proyectos, el código público y mi trabajo en comunidades.",
    content: `
## KiCord, más allá del repositorio

Fundé KiCord como un proyecto centrado en la personalización de Discord. El cliente es de código cerrado y se presenta desde su web oficial: kicord.es. El repositorio público de la adaptación de DOOM para Equicord/Vencord es un trabajo distinto: no es el código fuente del cliente.

## La web y el cliente son proyectos distintos

PapiGEGamer.com es mi laboratorio web. Su catálogo se actualiza con los repositorios públicos de GitHub, pero eso no cuenta toda la historia: proyectos como KiCord necesitan una ficha propia. Workbench muestra la actividad de esos repositorios públicos sin convertir un último push en un porcentaje de progreso.

## Lo que aportan las comunidades

Además de fundar KiCord y FNLB, he sido moderador en VALORANT y modero en NT. También llevo tareas de administración en FP y lr. Fundar, moderar y administrar son papeles distintos: cada uno cambia la manera de escuchar a la comunidad y decidir qué necesita una herramienta.
    `,
    date: "Dec 6, 2026",
    readTime: "2 min read",
    category: "community",
    tags: ["kicord", "github", "discord", "community"],
    author,
    featured: true,
    color: "from-primary/20 to-cyan-500/20",
  },
  {
    id: 1,
    slug: "building-papigecode-portfolio",
    title: "Construyendo el portfolio de PapiGECode",
    excerpt: "Cómo convertí una web personal en un laboratorio vivo con Next.js, integraciones públicas, animaciones y un sistema visual propio.",
    content: `
## Un laboratorio, no solo una página

PapiGECode reúne proyectos, experimentos, comunidades e integraciones en un mismo espacio. La interfaz tenía que sentirse técnica, pero también personal y fácil de explorar.

## Decisiones principales

- Next.js y TypeScript para una base mantenible.
- Componentes reutilizables para navegación, actividad y proyectos.
- GitHub como fuente pública de repositorios, con una copia de respaldo.
- Exportación estática de Next.js y APIs públicas servidas por Cloudflare Workers.
- Un lenguaje visual oscuro con acentos turquesa y movimiento contenido.

## El objetivo

La web no intenta parecer una plantilla corporativa. Documenta lo que construyo y deja que cada sección tenga una función: proyectos, actividad, notas y contacto.
    `,
    date: "Sep 1, 2026",
    readTime: "6 min read",
    category: "frontend",
    tags: ["nextjs", "react", "typescript", "portfolio"],
    author,
    featured: false,
    color: "from-primary/20 to-emerald-500/20",
  },
  {
    id: 2,
    slug: "duolingo-streak-keeper-automation",
    title: "Duolingo Streak Bot: de Playwright a Windows",
    excerpt: "La edición de escritorio usa detección visual y ajuste DPI; Playwright forma parte del historial del proyecto.",
    content: `
## Dos etapas distintas

La versión anterior usaba Playwright. La edición que se distribuye ahora es una aplicación de Windows que utiliza detección visual y necesita que la ventana de Duolingo esté visible.

## Qué se publica

El repositorio incluye el ejecutable, la documentación y scripts de instalación. No incluye el código fuente completo de la aplicación actual. La antigua edición de Playwright sigue disponible en el historial del repositorio.
    `,
    date: "Aug 18, 2026",
    readTime: "7 min read",
    category: "automation",
    tags: ["windows", "playwright", "automation", "dpi"],
    author,
    featured: false,
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: 3,
    slug: "kicord-discord-plugins",
    title: "KiCord: extender un cliente de Discord",
    excerpt: "El recorrido detrás de un cliente de Discord con instalación guiada, mejoras de experiencia y un ecosistema de plugins.",
    content: `
## Más control sobre la experiencia

KiCord es un cliente modificado de Discord de código cerrado. Parte de una idea sencilla: un cliente puede ser más útil cuando sus extensiones se instalan y mantienen con claridad.

## El papel de los plugins

Cada plugin resuelve una necesidad concreta. La documentación, la compatibilidad y una instalación predecible son tan importantes como el código que añade la funcionalidad.

Trabajar en este ecosistema también obliga a pensar en rendimiento, actualizaciones y en cómo comunicar los cambios a una comunidad activa.
    `,
    date: "Jul 30, 2026",
    readTime: "6 min read",
    category: "community",
    tags: ["discord", "kicord", "plugins"],
    author,
    featured: false,
    color: "from-indigo-500/20 to-purple-500/20",
  },
  {
    id: 4,
    slug: "project-vi-technical-archive",
    title: "Project VI: integridad, archivos y sistemas",
    excerpt: "Un archivo técnico para catalogar recursos, verificar integridad y experimentar con C++, Lua, HLSL y herramientas de sistemas.",
    content: `
## Cuando un archivo también es una herramienta

Project VI combina catalogación, hashes SHA-256 y verificación de integridad para que los recursos puedan comprobarse y recuperarse con confianza.

## Diseñar para volver a usarlo

La parte importante no es guardar datos una vez, sino poder entender qué se guardó, comprobar que no cambió y ampliar el archivo sin romper lo anterior.

Este proyecto conecta programación de sistemas, experimentación gráfica y tooling en un mismo espacio técnico.
    `,
    date: "Jun 12, 2026",
    readTime: "8 min read",
    category: "systems",
    tags: ["c++", "lua", "hlsl", "integrity"],
    author,
    featured: false,
    color: "from-orange-500/20 to-amber-500/20",
  },
  {
    id: 5,
    slug: "lanyard-discord-activity-dashboard",
    title: "De Discord a una actividad en directo",
    excerpt: "Cómo mostrar música, videojuegos y anime mediante presencia pública de Discord y Lanyard sin exponer tokens privados.",
    content: `
## Una presencia pública útil

La sección de actividad de PapiGECode transforma la presencia pública de Discord en una vista propia para música, juegos y anime.

## El reto de los cambios frecuentes

Las presencias pueden actualizarse varias veces por minuto. Para evitar parpadeos, la interfaz conserva la estructura del widget y cambia solo los datos que realmente han variado.

La integración muestra únicamente información pública y mantiene el diseño alineado con el resto de la web.
    `,
    date: "May 24, 2026",
    readTime: "7 min read",
    category: "integrations",
    tags: ["discord", "lanyard", "realtime", "api"],
    author,
    featured: false,
    color: "from-pink-500/20 to-red-500/20",
  },
  {
    id: 6,
    slug: "communities-and-open-source",
    title: "Código con contexto: comunidades y open source",
    excerpt: "Lo que moderar comunidades desde 2015 me enseñó sobre documentación, coordinación y software que otras personas puedan usar.",
    content: `
## El software también es coordinación

Mi trabajo con comunidades como FNLB, Nate Gentile, Edgar Pons y Thiago Community influye directamente en cómo diseño proyectos.

Escuchar, documentar y resolver conflictos son habilidades técnicas cuando un producto tiene usuarios reales. El código funciona mejor cuando entiende el espacio que va a ocupar.

Por eso PapiGECode mezcla repositorios, experimentos y comunidad: son partes de la misma trayectoria.
    `,
    date: "Apr 9, 2026",
    readTime: "5 min read",
    category: "community",
    tags: ["community", "opensource", "discord", "documentation"],
    author,
    featured: false,
    color: "from-teal-500/20 to-cyan-500/20",
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const currentPost = getPostBySlug(currentSlug)
  if (!currentPost) return []

  return blogPosts
    .filter((post) => post.slug !== currentSlug)
    .filter((post) => post.category === currentPost.category || post.tags.some((tag) => currentPost.tags.includes(tag)))
    .slice(0, limit)
}
