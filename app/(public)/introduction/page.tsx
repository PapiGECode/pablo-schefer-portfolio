import { socialMetadata } from "@/lib/social-metadata"
import IntroductionPageContent from "@/components/public/introduction/introduction-page-content"

export const metadata = {
  title: "Perfil",
  description: "Desarrollo web, gestión de comunidades y trabajo con creadores.",
  ...socialMetadata({ path: "/introduction", title: "Pablo Schefer", description: "Desarrollo web, gestión de comunidades y trabajo con creadores.", card: "introduction" }),
}

export default function IntroductionPage() {
  return <IntroductionPageContent />
}
