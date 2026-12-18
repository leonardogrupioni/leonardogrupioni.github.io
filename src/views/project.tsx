import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BackLink, Links, Prose } from "@/components/ui";
import { getProjects, staticParams } from "@/lib/content";
import { formatRange } from "@/lib/format";
import { HTML_LANG, localize, t, type Locale } from "@/lib/i18n";
import { renderMarkdown } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

export type SlugProps = { params: Promise<{ slug: string }> };

export const projectParams = () => staticParams(getProjects());

const find = (slug: string, locale: Locale) => getProjects(locale).find((p) => p.slug === slug && p.hasBody);

export async function projectMetadata({ params }: SlugProps, locale: Locale): Promise<Metadata> {
  const project = find((await params).slug, locale);
  return project
    ? pageMetadata({ locale, title: project.title, description: project.summary, path: `/projects/${project.slug}/` })
    : {};
}

export async function ProjectPage({ params, locale }: SlugProps & { locale: Locale }) {
  const project = find((await params).slug, locale);
  if (!project) notFound();
  const html = await renderMarkdown(project.body, locale);
  const dict = t(locale);

  const facts = [
    [dict.projects.facts.when, formatRange(project.date, project.endDate, locale)],
    [dict.projects.facts.context, project.context],
    [dict.projects.facts.role, project.role],
    [dict.projects.facts.stack, project.stack.join(", ")],
    [dict.projects.facts.result, project.highlight],
  ].filter(([, v]) => v);

  return (
    <article className="rise">
      <BackLink href={localize("/projects/", locale)} label={dict.projects.title} />
      <h1 className="text-2xl font-semibold tracking-tight">{project.title}</h1>
      <p className="mt-2 text-muted">{project.summary}</p>

      <dl className="mt-8 grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-1.5 text-sm">
        {facts.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="leading-6 text-faint">{k}</dt>
            <dd className="leading-6">{v}</dd>
          </div>
        ))}
      </dl>
      <Links links={project.links} locale={locale} className="mt-4" />

      {project.image && (
        <Image
          src={project.image}
          alt=""
          width={1344}
          height={756}
          className="mt-10 w-full rounded-xl border border-line"
        />
      )}

      <div className="mt-10" lang={project.bodyLang !== locale ? HTML_LANG[project.bodyLang] : undefined}>
        <Prose html={html} />
      </div>
    </article>
  );
}
