import Image from "next/image";
import { ProjectGrid, PublicationItem, Row, WritingItem } from "@/components/items";
import { ArrowUpRight, Html, Section, SmartLink } from "@/components/ui";
import { getNews, getProfile, getProjects, getPublications, getWriting } from "@/lib/content";
import { formatDate, isExternal } from "@/lib/format";
import { renderInline, renderMarkdown } from "@/lib/markdown";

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

  let i = 0;
  return (
    <>
      <section className="rise flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-md">
          <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="mt-2 text-muted">
            {profile.roles.map((r, idx) => (
              <span key={r.org}>
                {r.title} at{" "}
                {r.url ? (
                  <SmartLink href={r.url} className="link text-[var(--fg)]">
                    {r.org}
                  </SmartLink>
                ) : (
                  r.org
                )}
                {idx < profile.roles.length - 1 && <span className="text-faint"> · </span>}
              </span>
            ))}
          </p>
        </div>
        <Image
          src={profile.avatar}
          alt={profile.name}
          width={112}
          height={112}
          priority
          className="size-20 shrink-0 rounded-full object-cover ring-1 ring-[var(--line)] sm:size-28"
        />
      </section>

      <div className="rise" style={{ "--i": 1 } as React.CSSProperties}>
        <Html html={bio} className="rich mt-8 space-y-4 leading-relaxed text-[var(--fg)]/90" />

        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {links.map((l) => (
            <li key={l.url}>
              <SmartLink href={l.url} className="inline-flex items-center gap-1 text-muted transition-colors hover:text-[var(--fg)]">
                {l.label}
                {(isExternal(l.url) && !l.url.startsWith("mailto:")) || l.url.endsWith(".pdf") ? (
                  <ArrowUpRight className="size-2.5" />
                ) : null}
              </SmartLink>
            </li>
          ))}
        </ul>

        {profile.interests.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-1.5">
            {profile.interests.map((t) => (
              <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>

      {news.length > 0 && (
        <Section title="News" i={++i + 1}>
          <ul className="-my-2.5">
            {news.map((n, idx) => (
              <Row key={idx} date={formatDate(n.date, { short: true })}>
                <span className="rich text-[15px] [&_strong]:font-medium" dangerouslySetInnerHTML={{ __html: newsHtml[idx] }} />
              </Row>
            ))}
          </ul>
        </Section>
      )}

      {pubs.length > 0 && (
        <Section title="Selected research" href="/research/" linkLabel="All publications" i={++i + 1}>
          <div className="space-y-6">
            {pubs.map((p) => (
              <PublicationItem key={p.slug} pub={p} />
            ))}
          </div>
        </Section>
      )}

      {projects.length > 0 && (
        <Section title="Selected projects" href="/projects/" linkLabel="All projects" i={++i + 1}>
          <ProjectGrid projects={projects} />
        </Section>
      )}

      {writing.length > 0 && (
        <Section title="Writing" href="/writing/" i={++i + 1}>
          <ul className="-my-2.5">
            {writing.map((w) => (
              <WritingItem key={w.slug} post={w} />
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
