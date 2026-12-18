import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { BackLink, Links, Prose } from "@/components/ui";
import { getProfile, getPublications, staticParams } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { pageMetadata, plain } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => staticParams(getPublications());

const find = (slug: string) => getPublications().find((p) => p.slug === slug && p.hasBody);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pub = find((await params).slug);
  if (!pub) return {};
  const site = getProfile().url;
  const pdf = pub.links.find((l) => /pdf/i.test(l.label) || l.url.endsWith(".pdf"));
  const venueTag = pub.type === "journal" ? "citation_journal_title" : "citation_conference_title";

  return {
    ...pageMetadata({
      title: pub.title,
      description: pub.summary ?? plain(pub.body),
      path: `/research/${pub.slug}/`,
      type: "article",
    }),
    // Google Scholar reads these to index papers hosted on personal sites.
    other: {
      citation_title: pub.title,
      ...(pub.authors.length ? { citation_author: pub.authors } : {}),
      citation_publication_date: pub.date?.replaceAll("-", "/") ?? String(pub.year),
      ...(pub.status === "published" ? { [venueTag]: pub.venueFull ?? pub.venue } : {}),
      ...(pdf ? { citation_pdf_url: new URL(pdf.url, site).toString() } : {}),
    },
  };
}

export default async function PublicationPage({ params }: Props) {
  const pub = find((await params).slug);
  if (!pub) notFound();
  const html = await renderMarkdown(pub.body);
  const profile = getProfile();
  const authors = pub.authors.length ? pub.authors : [profile.fullName];

  return (
    <article className="rise">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ScholarlyArticle",
          headline: pub.title,
          name: pub.title,
          url: `${profile.url}/research/${pub.slug}/`,
          author: authors.map((name) => ({ "@type": "Person", name })),
          datePublished: pub.date ?? String(pub.year),
          ...(pub.summary ? { abstract: pub.summary } : {}),
          ...(pub.status === "published" ? { isPartOf: { "@type": "PublicationIssue", name: pub.venueFull ?? pub.venue } } : {}),
          ...(pub.award ? { award: pub.award } : {}),
          keywords: pub.tags.join(", "),
        }}
      />
      <BackLink href="/research/" label="Research" />
      <h1 className="text-2xl leading-tight font-semibold tracking-tight text-balance">{pub.title}</h1>
      {pub.authors.length > 0 && <p className="mt-3 text-muted">{pub.authors.join(", ")}</p>}
      <p className="mt-3 text-sm text-muted">
        <span className="italic">{pub.venueFull ?? pub.venue}</span>
        {pub.status !== "published" && `, ${pub.status.replace("-", " ")}`}
        {pub.note && <span className="text-faint"> · {pub.note}</span>}
      </p>
      {pub.award && <p className="mt-1 text-sm text-accent">{pub.award}</p>}
      <Links links={pub.links} className="mt-4" />

      <div className="mt-10">
        <Prose html={html} />
      </div>

      {pub.bibtex && (
        <section className="mt-12">
          <h2 className="mb-3 font-medium">Cite</h2>
          <pre className="overflow-x-auto rounded-lg border border-line bg-surface p-4 font-mono text-xs leading-relaxed">
            {pub.bibtex.trim()}
          </pre>
        </section>
      )}
    </article>
  );
}
