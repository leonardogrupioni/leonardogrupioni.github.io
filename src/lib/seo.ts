import type { Metadata } from "next";
import { getProfile } from "./content";
import { HTML_LANG, LOCALES, OG_LOCALE, localize, type Locale } from "./i18n";

export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "Leonardo Grupioni" };

/** hreflang links for a page that exists in every language ("/research/" and "/pt/research/"). */
export function languageAlternates(path: string, prefix = "") {
  return {
    ...Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], prefix + localize(path, l)])),
    "x-default": prefix + path,
  };
}

/**
 * Metadata for one page: title, description, canonical URL, hreflang alternates and social cards.
 * `path` is the English path ("/research/"); the Portuguese one is derived from it.
 * Child pages replace the parent's openGraph object entirely, so it is always rebuilt here.
 */
export function pageMetadata({
  locale,
  title,
  description,
  path,
  type = "website",
  publishedTime,
}: {
  locale: Locale;
  title?: string;
  description?: string;
  path: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
}): Metadata {
  const profile = getProfile(locale);
  const desc = description ?? profile.description;
  const ogTitle = title ?? `${profile.name} · ${profile.tagline}`;
  const url = localize(path, locale);
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type,
      url,
      siteName: profile.name,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      title: ogTitle,
      description: desc,
      images: [OG_IMAGE],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: desc, images: [OG_IMAGE.url] },
  };
}

/** Plain text from a short Markdown string, for meta descriptions. */
export function plain(md: string, max = 160) {
  const text = md
    .replace(/\$\$?([^$]+)\$\$?/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`#>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

/** schema.org Person, used on the home page. */
export function personJsonLd(locale: Locale) {
  const p = getProfile(locale);
  const pt = locale === "pt";
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.fullName,
    alternateName: p.name,
    url: `${p.url}${localize("/", locale)}`,
    image: `${p.url}${p.avatar}`,
    jobTitle: p.tagline,
    description: p.description,
    ...(p.email ? { email: `mailto:${p.email}` } : {}),
    address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressCountry: "BR" },
    worksFor: { "@type": "Organization", name: "Peacore", url: "https://peacore.com.br" },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: pt ? "Escola Politécnica da Universidade de São Paulo (POLI-USP)" : "University of São Paulo (POLI-USP)",
      url: "https://www.poli.usp.br",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: pt ? "Pontifícia Universidade Católica de São Paulo (PUC-SP)" : "Pontifical Catholic University of São Paulo (PUC-SP)",
    },
    knowsAbout: ["Deep learning", "Computer vision", "Remote sensing", "Environmental monitoring", "Software engineering"],
    sameAs: p.socials.map((s) => s.url).filter((u) => u.startsWith("http")),
  };
}

export function websiteJsonLd(locale: Locale) {
  const p = getProfile(locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: p.name,
    url: `${p.url}${localize("/", locale)}`,
    inLanguage: HTML_LANG[locale],
  };
}
