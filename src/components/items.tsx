import type { Entry } from "@/lib/content";
import { formatDate, formatRange } from "@/lib/format";
import type { Project, Publication, Talk, Writing } from "@/lib/schemas";
import { ArrowUpRight, Badge, LinkPills, SmartLink, Tag } from "./ui";

const ME = /grupioni/i;
const STATUS: Record<Publication["status"], string | null> = {
  published: null,
  accepted: "Accepted",
  "under-review": "Under review",
  "in-preparation": "In preparation",
};

function Authors({ authors }: { authors: string[] }) {
  if (!authors.length) return null;
  return (
    <p className="mt-1 text-sm text-muted">
      {authors.map((a, i) => (
        <span key={a + i}>
          {ME.test(a) ? <span className="text-[var(--fg)] underline decoration-accent/50 underline-offset-2">{a}</span> : a}
          {i < authors.length - 1 && ", "}
        </span>
      ))}
    </p>
  );
}

export function PublicationItem({ pub, showSummary = false }: { pub: Entry<Publication>; showSummary?: boolean }) {
  const href = pub.hasBody ? `/research/${pub.slug}/` : pub.links[0]?.url;
  const status = STATUS[pub.status];

  return (
    <article className="group">
      <h3 className="leading-snug font-medium">
        {href ? (
          <SmartLink href={href} className="link decoration-transparent">
            {pub.title}
          </SmartLink>
        ) : (
          pub.title
        )}
      </h3>
      <Authors authors={pub.authors} />
      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        <span className="text-muted italic">{pub.venue}</span>
        {pub.note && <span className="text-faint">· {pub.note}</span>}
        {pub.award && <Badge>★ {pub.award}</Badge>}
        {status && <Badge tone="neutral">{status}</Badge>}
      </div>
      {showSummary && pub.summary && <p className="mt-2 text-sm leading-relaxed text-muted">{pub.summary}</p>}
      <LinkPills links={pub.links} />
    </article>
  );
}

export function ProjectCard({ project }: { project: Entry<Project> }) {
  const href = project.hasBody ? `/projects/${project.slug}/` : project.links[0]?.url;
  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-medium leading-snug">{project.title}</h3>
        {href && (
          <ArrowUpRight className="mt-1 size-3 shrink-0 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        )}
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-4">
        {project.highlight && <Badge>{project.highlight}</Badge>}
        <Tag>
          {[project.context, formatRange(project.date, project.endDate)].filter(Boolean).join(" · ")}
        </Tag>
      </div>
    </>
  );
  const cls =
    "group flex h-full flex-col rounded-xl border border-line p-4 transition-colors hover:border-[var(--faint)] hover:bg-surface";
  return href ? (
    <SmartLink href={href} className={cls}>
      {inner}
    </SmartLink>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export function Row({ date, children }: { date: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[4rem_1fr] gap-x-3 sm:gap-x-4 py-2.5 sm:grid-cols-[5.5rem_1fr]">
      <span className="pt-px font-mono text-xs leading-6 text-faint tabular-nums">{date}</span>
      <div className="min-w-0 leading-6">{children}</div>
    </li>
  );
}

export function TalkItem({ talk }: { talk: Entry<Talk> }) {
  return (
    <Row date={formatDate(talk.date, { short: true })}>
      <p className="font-medium">{talk.title}</p>
      <p className="text-sm text-muted">
        {[talk.role, talk.event, talk.location].filter(Boolean).join(" · ")}
      </p>
      {talk.summary && <p className="mt-0.5 text-sm text-muted">{talk.summary}</p>}
      <LinkPills links={talk.links} />
    </Row>
  );
}

export function WritingItem({ post }: { post: Entry<Writing> }) {
  const href = post.externalUrl ?? `/writing/${post.slug}/`;
  return (
    <Row date={formatDate(post.date, { short: true })}>
      <SmartLink href={href} className="group inline-flex items-baseline gap-1.5 font-medium">
        <span className="link decoration-transparent">{post.title}</span>
        {post.externalUrl && <ArrowUpRight className="size-2.5 shrink-0 text-faint" />}
        {post.draft && <Badge tone="neutral">Draft</Badge>}
      </SmartLink>
      {(post.summary || post.publisher) && (
        <p className="text-sm text-muted">
          {post.publisher && <span className="text-faint">{post.publisher} · </span>}
          {post.summary}
        </p>
      )}
    </Row>
  );
}

export function ProjectGrid({ projects }: { projects: Entry<Project>[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {projects.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
    </div>
  );
}
