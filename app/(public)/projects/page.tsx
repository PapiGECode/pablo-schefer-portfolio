import { socialMetadata } from "@/lib/social-metadata"
import { ProjectsGrid } from "@/components/projects-grid";

export const metadata = {
  title: "Projects",
  description: "Explora repositorios, herramientas y experimentos de PapiGECode.",
  ...socialMetadata({ path: "/projects", title: "Proyectos de programación", description: "Explora repositorios, herramientas y experimentos de PapiGECode.", card: "projects" }),
}

export default function ProjectsPage() {
  return (
    <div className="pt-24">
      <ProjectsGrid standalone />
    </div>
  );
}
