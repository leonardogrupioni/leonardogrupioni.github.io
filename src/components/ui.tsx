import Link from "next/link";
import { isExternal } from "@/lib/format";
import { localize, type Locale } from "@/lib/i18n";

/**
 * Internal links use next/link; external links and files open in a new tab.
 * With `locale`, internal paths written in English ("/research/") point to that language's page.
 */
export function SmartLink({
  href,
  children,
  className,
  rel,
  locale,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Extra rel values, e.g. "me" for profiles that identify the site owner. */
  rel?: string;
  locale?: Locale;
}) {
  if (isExternal(href) || /\.(pdf|zip)$/i.test(href)) {
    const newTab = !href.startsWith("mailto:");
    const rels = [rel, newTab && "noopener noreferrer"].filter(Boolean).join(" ") || undefined;
    return (
      <a href={href} className={className} rel={rels} {...(newTab ? { target: "_blank" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={locale ? localize(href, locale) : href} className={className}>
      {children}
    </Link>
  );
}

export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="rise mb-14">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {children && <div className="mt-3 max-w-xl leading-relaxed text-muted">{children}</div>}
    </header>
  );
}

export function Section({
  title,
  href,
  linkLabel,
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
    <section className="rise mt-20" style={{ "--i": i } as React.CSSProperties}>
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="font-medium">{title}</h2>
        {href && (
          <Link href={href} className="text-sm text-muted transition-colors hover:text-[var(--fg)]">
            {linkLabel}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

/** Plain text links separated by dots: "PDF · Code · Slides". */
export function Links({
  links,
  locale,
  className = "mt-2",
}: {
  links: { label: string; url: string }[];
  locale: Locale;
  className?: string;
}) {
  if (!links.length) return null;
  return (
    <p className={`text-sm text-muted ${className}`}>
      {links.map((l, i) => (
        <span key={l.url + l.label}>
          {i > 0 && <span className="text-faint"> · </span>}
          <SmartLink href={l.url} className="link" locale={locale}>
            {l.label}
          </SmartLink>
        </span>
      ))}
    </p>
  );
}

/** Rendered Markdown. Only ever fed with our own content files. */
export function Html({ html, className = "" }: { html: string; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Prose({ html }: { html: string }) {
  return (
    <Html
      html={html}
      className="prose prose-zinc max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-lg prose-h3:text-base"
    />
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="text-muted">{children}</p>;
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="mb-10 inline-block text-sm text-muted transition-colors hover:text-[var(--fg)]">
      ← {label}
    </Link>
  );
}
