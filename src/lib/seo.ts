import type { Metadata } from "next";
import { getProfile } from "./content";

export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "Leonardo Grupioni" };

/**
 * Metadata for one page: title, description, canonical URL and social cards.
 * Child pages replace the parent's openGraph object entirely, so it is always rebuilt here.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
}: {
  title?: string;
  description?: string;
  path: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
}): Metadata {
  const profile = getProfile();
  const desc = description ?? profile.description;
  const ogTitle = title ?? `${profile.name} · ${profile.tagline}`;
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: profile.name,
      locale: "en_US",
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
export function personJsonLd() {
  const p = getProfile();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.fullName,
    alternateName: p.name,
    url: p.url,
    image: `${p.url}${p.avatar}`,
    jobTitle: p.tagline,
    description: p.description,
    ...(p.email ? { email: `mailto:${p.email}` } : {}),
    address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressCountry: "BR" },
    worksFor: { "@type": "Organization", name: "Peacore", url: "https://peacore.com.br" },
    affiliation: { "@type": "CollegeOrUniversity", name: "University of São Paulo (POLI-USP)", url: "https://www.poli.usp.br" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Pontifical Catholic University of São Paulo (PUC-SP)" },
    knowsAbout: ["Deep learning", "Computer vision", "Remote sensing", "Environmental monitoring", "Software engineering"],
    sameAs: p.socials.map((s) => s.url).filter((u) => u.startsWith("http")),
  };
}

export function websiteJsonLd() {
  const p = getProfile();
  return { "@context": "https://schema.org", "@type": "WebSite", name: p.name, url: p.url, inLanguage: "en" };
}
