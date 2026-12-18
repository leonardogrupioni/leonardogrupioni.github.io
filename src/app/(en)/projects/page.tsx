import { Projects, projectsMetadata } from "@/views/projects";

export const metadata = projectsMetadata("en");

export default function Page() {
  return <Projects locale="en" />;
}
