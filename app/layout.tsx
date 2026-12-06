import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-provider"
import { socialAccent, socialMetadata, socialOrigin } from "@/lib/social-metadata"
import { ConnectPanel } from "@/components/connect-panel"
import "./globals.css"

// Configure fonts with proper options
const geist = Geist({
  subsets: ["latin"],
  variable: '--font-geist',
  display: 'swap',
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: '--font-geist-mono',
  display: 'swap',
})
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const description = "El laboratorio digital de Pablo Schefer: software, proyectos y experimentos en código."

export const viewport: Viewport = { themeColor: socialAccent }

export const metadata: Metadata = {
  ...socialMetadata({ path: "/", title: "PapiGECode — Laboratorio digital", description, card: "home" }),
  metadataBase: socialOrigin,
  title: {
    default: "PapiGECode",
    template: "%s | PapiGECode",
  },
  description,
  keywords: ["Software Engineering", "Web Development", "Next.js", "React", "TypeScript", "AI", "Machine Learning", "Systems Programming", "Code Experiments"],
  authors: [{ name: "Pablo Schefer Orduña", url: "https://github.com/PapiGECode" }],
  creator: "Pablo Schefer Orduña",
  publisher: "Pablo Schefer Orduña",
  generator: "v0.app",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: "/papigecode-logo.png",
    apple: "/papigecode-logo.png",
  },
  manifest: "/site.webmanifest",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true} storageKey="theme-mode">
          <LanguageProvider>{children}<ConnectPanel /></LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
