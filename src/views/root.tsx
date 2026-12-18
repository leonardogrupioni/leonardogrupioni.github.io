import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "@/app/globals.css";
import { SiteHeader, type NavItem } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme";
import { SmartLink } from "@/components/ui";
import { getProfile, getProjects, getPublications, getTalks, getWriting } from "@/lib/content";
import { HTML_LANG, localize, t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export function rootMetadata(locale: Locale): Metadata {
  const profile = getProfile(locale);
  return {
    ...pageMetadata({ locale, path: "/" }),
    metadataBase: new URL(profile.url),
    title: { default: `${profile.name} · ${profile.tagline}`, template: `%s · ${profile.name}` },
    applicationName: profile.name,
    authors: [{ name: profile.fullName, url: profile.url }],
    creator: profile.fullName,
    robots: { index: true, follow: true },
    icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
    formatDetection: { telephone: false },
  };
}

/**
 * GitHub Pages can't send security headers, so the policy goes in a <meta> tag.
 * Next's static export inlines bootstrap scripts, hence 'unsafe-inline'; everything
 * else is locked to this origin. Production only: the dev server needs eval and websockets.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "upgrade-insecure-requests",
].join("; ");

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfb" },
    { media: "(prefers-color-scheme: dark)", color: "#111113" },
  ],
};

/** <html> and <body> for every page. Each language has its own root layout so <html lang> is right. */
export function RootLayout({
  locale,
  children,
  languageSwitch,
}: {
  locale: Locale;
  children: React.ReactNode;
  languageSwitch?: boolean;
}) {
  const profile = getProfile(locale);
  const dict = t(locale);
  // Sections with no content yet are left out of the navigation.
  const nav: NavItem[] = [
    { href: "/research/", label: dict.nav.research, show: getPublications().length > 0 },
    { href: "/projects/", label: dict.nav.projects, show: getProjects().length > 0 },
    { href: "/writing/", label: dict.nav.writing, show: getWriting().length > 0 },
    { href: "/talks/", label: dict.nav.talks, show: getTalks().length > 0 },
    { href: "/cv/", label: dict.nav.cv, show: true },
  ]
    .filter((n) => n.show)
    .map(({ href, label }) => ({ href: localize(href, locale), label }));

  return (
    <html lang={HTML_LANG[locale]} suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        {process.env.NODE_ENV === "production" && <meta httpEquiv="Content-Security-Policy" content={CSP} />}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className="font-sans">
        <ThemeProvider>
          <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50">
            {dict.skip}
          </a>
          <SiteHeader name={profile.name} nav={nav} locale={locale} languageSwitch={languageSwitch} />
          <main id="content" className="mx-auto min-h-[calc(100svh-9rem)] max-w-2xl px-5 pt-14 pb-24">
            {children}
          </main>
          <footer className="mx-auto flex max-w-2xl flex-col gap-3 border-t border-line px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} {profile.name} · {profile.location}
            </span>
            <span className="flex gap-4">
              {profile.socials.map((s) => (
                <SmartLink key={s.url} href={s.url} className="hover:text-[var(--fg)]">
                  {s.label}
                </SmartLink>
              ))}
            </span>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
