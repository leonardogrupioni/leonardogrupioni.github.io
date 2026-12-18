import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { SiteHeader, type NavItem } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme";
import { SmartLink } from "@/components/ui";
import { getProfile, getProjects, getPublications, getTalks, getWriting } from "@/lib/content";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const profile = getProfile();

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: `${profile.name}`, template: `%s · ${profile.name}` },
  description: profile.description,
  authors: [{ name: profile.fullName, url: profile.url }],
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: profile.name,
    description: profile.description,
    images: [{ url: profile.avatar }],
  },
  twitter: { card: "summary", title: profile.name, description: profile.description },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfb" },
    { media: "(prefers-color-scheme: dark)", color: "#111113" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Sections with no content yet are left out of the navigation.
  const nav: NavItem[] = [
    { href: "/research/", label: "Research", show: getPublications().length > 0 },
    { href: "/projects/", label: "Projects", show: getProjects().length > 0 },
    { href: "/writing/", label: "Writing", show: getWriting().length > 0 },
    { href: "/talks/", label: "Talks", show: getTalks().length > 0 },
    { href: "/cv/", label: "CV", show: true },
  ]
    .filter((n) => n.show)
    .map(({ href, label }) => ({ href, label }));

  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans">
        <ThemeProvider>
          <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50">
            Skip to content
          </a>
          <SiteHeader name={profile.name} nav={nav} />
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
