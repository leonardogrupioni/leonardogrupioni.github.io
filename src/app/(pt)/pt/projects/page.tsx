import { Projects, projectsMetadata } from "@/views/projects";

export const metadata = projectsMetadata("pt");

export default function Page() {
  return <Projects locale="pt" />;
}
