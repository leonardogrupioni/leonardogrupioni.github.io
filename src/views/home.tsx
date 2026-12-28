import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { ProjectList, PublicationItem, Row, WritingItem } from "@/components/items";
import { Html, Section, SmartLink } from "@/components/ui";
import { getNews, getProfile, getProjects, getPublications, getWriting } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { localize, t, type Locale } from "@/lib/i18n";
import { renderInline, renderMarkdown } from "@/lib/markdown";
import { pageMetadata, personJsonLd, websiteJsonLd } from "@/lib/seo";

export const homeMetadata = (locale: Locale): Metadata => pageMetadata({ locale, path: "/", type: "profile" });

const NEWS_ON_HOME = 6;

export async function Home({ locale }: { locale: Locale }) {
  const dict = t(locale);
  const profile = getProfile(locale);
  const news = getNews(locale).slice(0, NEWS_ON_HOME);
  const pubs = getPublications(locale).filter((p) => p.featured);
  const projects = getProjects(locale).filter((p) => p.featured);
  const writing = getWriting(locale).slice(0, 3);

  const bio = await renderMarkdown(profile.bio, locale);
  const newsHtml = await Promise.all(news.map((n) => renderInline(n.text, locale)));

  const links = [...profile.socials, ...(profile.resume ? [{ label: dict.resume, url: profile.resume }] : [])];

  let i = 1;
  return (
    <>
      <JsonLd data={[personJsonLd(locale), websiteJsonLd(locale)]} />
      <section className="rise flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-8">
        {/* Both photos load up front so switching themes is instant; CSS shows one of them. */}
        {[
          { src: profile.avatarLight ?? profile.avatar, show: "dark:hidden" },
          { src: profile.avatar, show: "hidden dark:block" },
        ].map(({ src, show }) => (
          <Image
            key={show}
            src={src}
            alt={profile.name}
            width={352}
            height={352}
            loading="eager"
            className={`size-32 shrink-0 rounded-2xl object-cover sm:size-44 ${show}`}
          />
        ))}
        <div className="pb-1">
          <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
          <ul className="mt-2 space-y-0.5 text-muted">
            {profile.roles.map((r) => (
              <li key={r.org}>
                {r.title} {dict.at}{" "}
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
        <Section title={dict.home.news} i={++i}>
          <ul className="-my-2">
            {news.map((n, idx) => (
              <Row key={idx} date={formatDate(n.date, locale, { short: true })}>
                <span className="rich [&_strong]:font-medium" dangerouslySetInnerHTML={{ __html: newsHtml[idx] }} />
              </Row>
            ))}
          </ul>
        </Section>
      )}

      {pubs.length > 0 && (
        <Section
          title={dict.home.research}
          href={localize("/research/", locale)}
          linkLabel={dict.home.allResearch}
          i={++i}
        >
          <div className="space-y-7">
            {pubs.map((p) => (
              <PublicationItem key={p.slug} pub={p} locale={locale} />
            ))}
          </div>
        </Section>
      )}

      {projects.length > 0 && (
        <Section
          title={dict.home.projects}
          href={localize("/projects/", locale)}
          linkLabel={dict.home.allProjects}
          i={++i}
        >
          <ProjectList projects={projects} locale={locale} />
        </Section>
      )}

      {writing.length > 0 && (
        <Section title={dict.home.writing} href={localize("/writing/", locale)} linkLabel={dict.viewAll} i={++i}>
          <ul className="-my-2">
            {writing.map((w) => (
              <WritingItem key={w.slug} post={w} locale={locale} />
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
