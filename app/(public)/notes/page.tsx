import { socialMetadata } from "@/lib/social-metadata"
import { NotesPageContent } from "@/components/public/notes/notes-page-content";

export const metadata = {
  title: "Lab Notes",
  description: "Apuntes sobre proyectos, integraciones y automatizaciones.",
  ...socialMetadata({ path: "/notes", title: "Notas del laboratorio", description: "Apuntes sobre proyectos, integraciones y automatizaciones.", card: "blog" }),
}

export default function NotesPage() {
  return (
    <div className="pt-24">
      <NotesPageContent />
    </div>
  );
}
