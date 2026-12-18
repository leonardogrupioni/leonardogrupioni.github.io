import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { ProjectList, PublicationItem, Row, WritingItem } from "@/components/items";
import { Html, Section, SmartLink } from "@/components/ui";
import { getNews, getProfile, getProjects, getPublications, getWriting } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { renderInline, renderMarkdown } from "@/lib/markdown";
import { pageMetadata, personJsonLd, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ path: "/", type: "profile" });

const NEWS_ON_HOME = 6;

export default async function Home() {
  const profile = getProfile();
  const news = getNews().slice(0, NEWS_ON_HOME);
  const pubs = getPublications().filter((p) => p.featured);
  const projects = getProjects().filter((p) => p.featured);
  const writing = getWriting().slice(0, 3);

  const bio = await renderMarkdown(profile.bio);
  const newsHtml = await Promise.all(news.map((n) => renderInline(n.text)));

  const links = [...profile.socials, ...(profile.resume ? [{ label: "Resume", url: profile.resume }] : [])];

  let i = 1;
  return (
    <>
      <JsonLd data={[personJsonLd(), websiteJsonLd()]} />
      <section className="rise flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-8">
        <Image
          src={profile.avatar}
          alt={profile.name}
          width={352}
          height={352}
          priority
          className="size-32 shrink-0 rounded-2xl object-cover sm:size-44"
        />
        <div className="pb-1">
          <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
          <ul className="mt-2 space-y-0.5 text-muted">
            {profile.roles.map((r) => (
              <li key={r.org}>
                {r.title} at{" "}
                {r.url ? (
                  <SmartLink href={r.url} className="link text-[var(--fg)]">
                    {r.org}
                  </SmartLink>
                ) : (
                  r.org
                )}
              </li>
            ))}
            <li className="text-faint">{profile.location}</li>
          </ul>
        </div>
      </section>

      <div className="rise" style={{ "--i": 1 } as React.CSSProperties}>
        <Html html={bio} className="rich mt-10 space-y-4 leading-relaxed" />

        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {links.map((l) => (
            <SmartLink key={l.url} href={l.url} className="link" rel={l.url.startsWith("http") ? "me" : undefined}>
              {l.label}
            </SmartLink>
          ))}
        </p>
      </div>

      {news.length > 0 && (
        <Section title="News" i={++i}>
          <ul className="-my-2">
            {news.map((n, idx) => (
              <Row key={idx} date={formatDate(n.date, { short: true })}>
                <span className="rich [&_strong]:font-medium" dangerouslySetInnerHTML={{ __html: newsHtml[idx] }} />
              </Row>
            ))}
          </ul>
        </Section>
      )}

      {pubs.length > 0 && (
        <Section title="Selected research" href="/research/" linkLabel="All publications" i={++i}>
          <div className="space-y-7">
            {pubs.map((p) => (
              <PublicationItem key={p.slug} pub={p} />
            ))}
          </div>
        </Section>
      )}

      {projects.length > 0 && (
        <Section title="Selected projects" href="/projects/" linkLabel="All projects" i={++i}>
          <ProjectList projects={projects} />
        </Section>
      )}

      {writing.length > 0 && (
        <Section title="Writing" href="/writing/" i={++i}>
          <ul className="-my-2">
            {writing.map((w) => (
              <WritingItem key={w.slug} post={w} />
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
