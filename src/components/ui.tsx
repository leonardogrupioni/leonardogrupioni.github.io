import Link from "next/link";
import { isExternal } from "@/lib/format";

/** Internal links use next/link; external ones open in a new tab. */
export function SmartLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (isExternal(href) || /\.(pdf|zip)$/i.test(href)) {
    const newTab = !href.startsWith("mailto:");
    return (
      <a href={href} className={className} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function ArrowUpRight({ className = "size-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <path d="M3.5 8.5l5-5M4.5 3.5h4v4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="rise mb-12">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {children && <div className="mt-3 max-w-xl text-muted">{children}</div>}
    </header>
  );
}

export function Section({
  title,
  href,
  linkLabel = "View all",
  children,
  i = 0,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  children: React.ReactNode;
  i?: number;
}) {
  return (
    <section className="rise mt-16" style={{ "--i": i } as React.CSSProperties}>
      <div className="mb-5 flex items-baseline justify-between">
        <h2 className="font-mono text-xs tracking-wider text-faint uppercase">{title}</h2>
        {href && (
          <Link href={href} className="group inline-flex items-center gap-1 text-sm text-muted hover:text-[var(--fg)]">
            {linkLabel}
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[11px] text-faint">{children}</span>;
}

export function Badge({ children, tone = "accent" }: { children: React.ReactNode; tone?: "accent" | "neutral" }) {
  const styles =
    tone === "accent"
      ? "bg-accent-soft text-accent"
      : "border border-line text-muted";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] leading-4 font-medium ${styles}`}>
      {children}
    </span>
  );
}

export function LinkPills({ links }: { links: { label: string; url: string }[] }) {
  if (!links.length) return null;
  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {links.map((l) => (
        <SmartLink
          key={l.url + l.label}
          href={l.url}
          className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)]"
        >
          {l.label}
          {isExternal(l.url) && <ArrowUpRight className="size-2.5" />}
        </SmartLink>
      ))}
    </div>
  );
}

/** Rendered Markdown. Only ever fed with our own content files. */
export function Html({ html, className = "" }: { html: string; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Prose({ html }: { html: string }) {
  return <Html html={html} className="prose prose-zinc max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-lg prose-h3:text-base" />;
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="rounded-xl border border-dashed border-line px-5 py-8 text-center text-sm text-muted">{children}</p>;
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group mb-10 inline-flex items-center gap-1.5 text-sm text-muted hover:text-[var(--fg)]">
      <span className="transition-transform group-hover:-translate-x-0.5">←</span> {label}
    </Link>
  );
}
