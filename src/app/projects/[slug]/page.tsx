import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BackLink, Links, Prose } from "@/components/ui";
import { getProjects, staticParams } from "@/lib/content";
import { formatRange } from "@/lib/format";
import { renderMarkdown } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => staticParams(getProjects());

const find = (slug: string) => getProjects().find((p) => p.slug === slug && p.hasBody);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = find((await params).slug);
  return project
    ? pageMetadata({ title: project.title, description: project.summary, path: `/projects/${project.slug}/` })
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = find((await params).slug);
  if (!project) notFound();
  const html = await renderMarkdown(project.body);

  const facts = [
    ["When", formatRange(project.date, project.endDate)],
    ["Context", project.context],
    ["Role", project.role],
    ["Stack", project.stack.join(", ")],
    ["Result", project.highlight],
  ].filter(([, v]) => v);

  return (
    <article className="rise">
      <BackLink href="/projects/" label="Projects" />
      <h1 className="text-2xl font-semibold tracking-tight">{project.title}</h1>
      <p className="mt-2 text-muted">{project.summary}</p>

      <dl className="mt-8 grid grid-cols-[5rem_1fr] gap-x-4 gap-y-1.5 text-sm">
        {facts.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="leading-6 text-faint">{k}</dt>
            <dd className="leading-6">{v}</dd>
          </div>
        ))}
      </dl>
      <Links links={project.links} className="mt-4" />

      {project.image && (
        <Image
          src={project.image}
          alt=""
          width={1344}
          height={756}
          className="mt-10 w-full rounded-xl border border-line"
        />
      )}

      <div className="mt-10">
        <Prose html={html} />
      </div>
    </article>
  );
}
