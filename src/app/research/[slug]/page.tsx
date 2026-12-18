import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink, Badge, LinkPills, Prose } from "@/components/ui";
import { getPublications, staticParams } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => staticParams(getPublications());

const find = (slug: string) => getPublications().find((p) => p.slug === slug && p.hasBody);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pub = find((await params).slug);
  return pub ? { title: pub.title, description: pub.summary } : {};
}

export default async function PublicationPage({ params }: Props) {
  const pub = find((await params).slug);
  if (!pub) notFound();
  const html = await renderMarkdown(pub.body);

  return (
    <article className="rise">
      <BackLink href="/research/" label="Research" />
      <h1 className="text-2xl leading-tight font-semibold tracking-tight text-balance">{pub.title}</h1>
      {pub.authors.length > 0 && <p className="mt-3 text-muted">{pub.authors.join(", ")}</p>}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted italic">{pub.venueFull ?? pub.venue}</span>
        {pub.note && <span className="text-faint">· {pub.note}</span>}
      </div>
      {(pub.award || pub.status !== "published") && (
        <div className="mt-3 flex flex-wrap gap-2">
          {pub.award && <Badge>★ {pub.award}</Badge>}
          {pub.status !== "published" && <Badge tone="neutral">{pub.status.replace("-", " ")}</Badge>}
        </div>
      )}
      <LinkPills links={pub.links} />

      <div className="mt-10">
        <Prose html={html} />
      </div>

      {pub.bibtex && (
        <section className="mt-12">
          <h2 className="mb-3 font-mono text-xs tracking-wider text-faint uppercase">Cite</h2>
          <pre className="overflow-x-auto rounded-lg border border-line bg-surface p-4 font-mono text-xs leading-relaxed">
            {pub.bibtex.trim()}
          </pre>
        </section>
      )}
    </article>
  );
}
