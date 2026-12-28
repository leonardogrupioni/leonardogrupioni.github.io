import type { Metadata } from "next";
import { ProjectList } from "@/components/items";
import { Empty, PageHeader } from "@/components/ui";
import { getProjects } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const projectsMetadata = (locale: Locale): Metadata =>
  pageMetadata({ locale, title: t(locale).projects.title, description: t(locale).projects.description, path: "/projects/" });

export function Projects({ locale }: { locale: Locale }) {
  const dict = t(locale).projects;
  const projects = getProjects(locale);

  return (
    <>
      <PageHeader title={dict.title}>
        <p>{dict.intro}</p>
      </PageHeader>
      {projects.length === 0 ? (
        <Empty>{dict.empty}</Empty>
      ) : (
        <div className="rise" style={{ "--i": 1 } as React.CSSProperties}>
          <ProjectList projects={projects} locale={locale} />
        </div>
      )}
    </>
  );
}
