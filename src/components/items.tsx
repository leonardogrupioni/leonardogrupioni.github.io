import type { Entry } from "@/lib/content";
import { formatDate, formatYears } from "@/lib/format";
import { t, type Locale } from "@/lib/i18n";
import type { Project, Publication, Talk, Writing } from "@/lib/schemas";
import { Links, SmartLink } from "./ui";

const ME = /grupioni/i;

const Dot = () => <span className="text-faint"> · </span>;

function Title({ href, locale, children }: { href?: string; locale: Locale; children: React.ReactNode }) {
  return href ? (
    <SmartLink href={href} locale={locale} className="link decoration-transparent">
      {children}
    </SmartLink>
  ) : (
    <>{children}</>
  );
}

export function PublicationItem({
  pub,
  locale,
  showSummary = false,
}: {
  pub: Entry<Publication>;
  locale: Locale;
  showSummary?: boolean;
}) {
  const href = pub.hasBody ? `/research/${pub.slug}/` : pub.links[0]?.url;
  const status = t(locale).status[pub.status];

  return (
    <article>
      <h3 className="leading-snug font-medium">
        <Title href={href} locale={locale}>
          {pub.title}
        </Title>
      </h3>
      {pub.authors.length > 0 && (
        <p className="mt-1 text-sm text-muted">
          {pub.authors.map((a, i) => (
            <span key={a + i}>
              {ME.test(a) ? <span className="text-[var(--fg)]">{a}</span> : a}
              {i < pub.authors.length - 1 && ", "}
            </span>
          ))}
        </p>
      )}
      <p className="mt-1 text-sm text-muted">
        <span className="italic">{pub.venue}</span>
        {status && `, ${status}`}
        {pub.note && (
          <>
            <Dot />
            {pub.note}
          </>
        )}
        {pub.award && (
          <>
            <Dot />
            <span className="text-accent">{pub.award}</span>
          </>
        )}
      </p>
      {showSummary && pub.summary && <p className="mt-2 text-sm leading-relaxed text-muted">{pub.summary}</p>}
      <Links links={pub.links} locale={locale} />
    </article>
  );
}

export function ProjectItem({ project, locale }: { project: Entry<Project>; locale: Locale }) {
  const href = project.hasBody ? `/projects/${project.slug}/` : project.links[0]?.url;
  return (
    <article>
      <div className="flex items-baseline justify-between gap-6">
        <h3 className="font-medium">
          <Title href={href} locale={locale}>
            {project.title}
          </Title>
        </h3>
        <span className="shrink-0 text-sm text-faint tabular-nums">
          {formatYears(project.date, project.endDate, locale)}
        </span>
      </div>
      <p className="mt-1 leading-relaxed text-muted">{project.summary}</p>
      {(project.context || project.highlight) && (
        <p className="mt-1 text-sm text-faint">
          {project.context}
          {project.context && project.highlight && <Dot />}
          {project.highlight}
        </p>
      )}
    </article>
  );
}

export function ProjectList({ projects, locale }: { projects: Entry<Project>[]; locale: Locale }) {
  return (
    <div className="space-y-8">
      {projects.map((p) => (
        <ProjectItem key={p.slug} project={p} locale={locale} />
      ))}
    </div>
  );
}

export function Row({ date, children }: { date: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[4.25rem_1fr] gap-x-3 py-2 sm:grid-cols-[5rem_1fr] sm:gap-x-4">
      <span className="text-sm leading-6 text-faint tabular-nums">{date}</span>
      <div className="min-w-0 leading-6">{children}</div>
    </li>
  );
}

export function TalkItem({ talk, locale }: { talk: Entry<Talk>; locale: Locale }) {
  return (
    <Row date={formatDate(talk.date, locale, { short: true })}>
      <p className="font-medium">{talk.title}</p>
      <p className="text-sm text-muted">{[talk.role, talk.event, talk.location].filter(Boolean).join(" · ")}</p>
      {talk.summary && <p className="text-sm text-muted">{talk.summary}</p>}
      <Links links={talk.links} locale={locale} className="mt-1" />
    </Row>
  );
}

export function WritingItem({ post, locale }: { post: Entry<Writing>; locale: Locale }) {
  const href = post.externalUrl ?? `/writing/${post.slug}/`;
  return (
    <Row date={formatDate(post.date, locale, { short: true })}>
      <p className="font-medium" lang={post.lang}>
        <Title href={href} locale={locale}>
          {post.title}
        </Title>
        {post.draft && <span className="ml-2 text-sm font-normal text-faint">{t(locale).draft}</span>}
      </p>
      {(post.summary || post.publisher) && (
        <p className="text-sm text-muted">
          {post.publisher && (
            <>
              {post.publisher}
              {post.summary && <Dot />}
            </>
          )}
          {post.summary}
        </p>
      )}
    </Row>
  );
}
