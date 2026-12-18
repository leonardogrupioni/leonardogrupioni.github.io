import type { Metadata } from "next";
import { ProjectList } from "@/components/items";
import { Empty, PageHeader, SmartLink } from "@/components/ui";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Projects by Leonardo Grupioni: deep learning research on the Amazon and full-stack platforms built at Peacore.",
  path: "/projects/",
});

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <>
      <PageHeader title="Projects">
        <p>
          Research, client work at{" "}
          <SmartLink href="https://peacore.com.br" className="link text-[var(--fg)]">
            Peacore
          </SmartLink>
          , and things I built along the way.
        </p>
      </PageHeader>
      {projects.length === 0 ? (
        <Empty>No projects yet.</Empty>
      ) : (
        <div className="rise" style={{ "--i": 1 } as React.CSSProperties}>
          <ProjectList projects={projects} />
        </div>
      )}
    </>
  );
}
