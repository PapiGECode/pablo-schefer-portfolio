import Home from "../page"
import type { Metadata } from "next"
import { socialMetadata, socialOrigin } from "@/lib/social-metadata"

export const metadata: Metadata = {
  ...socialMetadata({
    path: "/compartir",
    title: "PapiGECode — Laboratorio digital",
    description: "El laboratorio digital de Pablo Schefer: software, proyectos y experimentos en código.",
    card: "home",
  }),
  alternates: { canonical: socialOrigin.href },
  robots: { index: false, follow: true },
}

export default Home
