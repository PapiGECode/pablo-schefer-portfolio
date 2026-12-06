import { socialMetadata } from "@/lib/social-metadata"
import { ProjectsPageContent } from "@/components/public/projects/projects-page-content";

export const metadata = {
  title: "Projects",
  description: "Explora repositorios, herramientas y experimentos de PapiGECode.",
  ...socialMetadata({ path: "/projects", title: "Proyectos de programación", description: "Explora repositorios, herramientas y experimentos de PapiGECode.", card: "projects" }),
}

export default function ProjectsPage() {
  return (
    <div className="pt-24">
      <ProjectsPageContent />
    </div>
  );
}
