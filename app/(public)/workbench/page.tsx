import { socialMetadata } from "@/lib/social-metadata"
import { WorkbenchPageContent } from "@/components/public/workbench/workbench-page-content";

export const metadata = {
  title: "Workbench",
  description: "La mesa de desarrollo de PapiGECode: repositorios y actividad reciente.",
  ...socialMetadata({ path: "/workbench", title: "Workbench", description: "La mesa de desarrollo de PapiGECode: repositorios y actividad reciente.", card: "workbench" }),
}

export default function WorkbenchPage() {
  return (
    <div className="pt-24">
      <WorkbenchPageContent />
    </div>
  );
}
