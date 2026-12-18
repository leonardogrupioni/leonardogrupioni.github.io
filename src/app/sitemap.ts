import type { MetadataRoute } from "next";
import { getProfile, getProjects, getPublications, getTalks, getWriting } from "@/lib/content";
import { LOCALES, localize } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";

export const dynamic = "force-static";

/** Every page in both languages, each listing its translations (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getProfile().url;
  const sections: [string, number][] = [
    ["/research/", getPublications().length],
    ["/projects/", getProjects().length],
    ["/writing/", getWriting().length],
    ["/talks/", getTalks().length],
  ];
  const pages: { path: string; priority: number; date?: string }[] = [
    { path: "/", priority: 1 },
    { path: "/cv/", priority: 0.8 },
    ...sections.filter(([, n]) => n > 0).map(([path]) => ({ path, priority: 0.8 })),
    ...getPublications()
      .filter((p) => p.hasBody)
      .map((p) => ({ path: `/research/${p.slug}/`, priority: 0.6, date: p.date })),
    ...getProjects()
      .filter((p) => p.hasBody)
      .map((p) => ({ path: `/projects/${p.slug}/`, priority: 0.6 })),
    ...getWriting()
      .filter((p) => p.hasBody && !p.externalUrl)
      .map((p) => ({ path: `/writing/${p.slug}/`, priority: 0.6, date: p.date })),
  ];

  return pages.flatMap(({ path, priority, date }) =>
    LOCALES.map((locale) => ({
      url: base + localize(path, locale),
      priority,
      alternates: { languages: languageAlternates(path, base) },
      ...(date && date.length === 10 ? { lastModified: date } : {}),
    })),
  );
}
