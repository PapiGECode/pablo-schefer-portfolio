import type { Metadata } from "next"

export const socialOrigin = new URL("https://papigegamer.com")
export const socialAccent = "#24e3df"
const siteName = "PapiGECode"

type Card = "home" | "projects" | "workbench" | "blog" | "introduction"
type SocialPage = { path: string; title: string; description: string; card: Card }

export function socialMetadata({ path, title, description, card }: SocialPage): Metadata {
  const url = new URL(path, socialOrigin).href
  const image = {
    url: new URL("/social/" + card + "-v1.png", socialOrigin).href,
    width: 1200,
    height: 630,
    type: "image/png",
    alt: title + " — tarjeta gráfica de PapiGECode en negro y cian",
  }
  return {
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "es_ES", url, siteName, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image], creator: "@PapiGECode" },
  }
}
