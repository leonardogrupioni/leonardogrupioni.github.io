"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HTML_LANG, delocalize, localize, t, type Locale } from "@/lib/i18n";
import { ThemeToggle } from "./theme";

export type NavItem = { href: string; label: string };

export function SiteHeader({
  name,
  nav,
  locale,
  languageSwitch = true,
}: {
  name: string;
  nav: NavItem[];
  locale: Locale;
  /** Off on the 404 page, which has no translation to switch to. */
  languageSwitch?: boolean;
}) {
  const pathname = usePathname();
  const dict = t(locale);
  const other: Locale = locale === "en" ? "pt" : "en";
  // Same page in the other language: every page exists in both.
  const switchHref = localize(delocalize(pathname), other);

  return (
    <header className="sticky top-0 z-20 bg-[var(--bg)]/75 backdrop-blur-md">
      {/* Mobile: name + controls on one row, nav on a second row. Desktop: a single row. */}
      <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-x-4 px-5 sm:h-14 sm:flex-nowrap">
        <Link
          href={localize("/", locale)}
          className="flex h-12 shrink-0 items-center text-[15px] font-medium tracking-tight sm:h-auto"
        >
          {name}
        </Link>
        <div className="order-2 flex items-center sm:order-3">
          {/* A plain <a>: each language has its own root layout, so switching reloads the page anyway. */}
          {languageSwitch && (
            <a
              href={switchHref}
              hrefLang={HTML_LANG[other]}
              lang={HTML_LANG[other]}
              aria-label={dict.switchTo.aria}
              title={dict.switchTo.label}
              className="grid h-10 min-w-10 place-items-center rounded-full px-2 text-xs font-medium tracking-wide text-muted transition-colors hover:bg-surface hover:text-[var(--fg)]"
            >
              {dict.switchTo.short}
            </a>
          )}
          <ThemeToggle labels={dict.theme} />
        </div>
        <nav className="order-3 -mx-2.5 flex w-[calc(100%+1.25rem)] items-center gap-0.5 overflow-x-auto pb-2 text-sm [scrollbar-width:none] sm:order-2 sm:mx-0 sm:ml-auto sm:w-auto sm:pb-0">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-2.5 py-1.5 whitespace-nowrap transition-colors ${
                  active ? "text-[var(--fg)]" : "text-muted hover:text-[var(--fg)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
