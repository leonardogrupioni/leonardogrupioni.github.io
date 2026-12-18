import type { MetadataRoute } from "next";
import { getProfile, getProjects, getPublications, getTalks, getWriting } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getProfile().url;
  const sections: [string, number][] = [
    ["research/", getPublications().length],
    ["projects/", getProjects().length],
    ["writing/", getWriting().length],
    ["talks/", getTalks().length],
  ];
  const pages = ["", "cv/", ...sections.filter(([, n]) => n > 0).map(([p]) => p)];
  const detail: { path: string; date?: string }[] = [
    ...getPublications().filter((p) => p.hasBody).map((p) => ({ path: `research/${p.slug}/`, date: p.date })),
    ...getProjects().filter((p) => p.hasBody).map((p) => ({ path: `projects/${p.slug}/` })),
    ...getWriting()
      .filter((p) => p.hasBody && !p.externalUrl)
      .map((p) => ({ path: `writing/${p.slug}/`, date: p.date })),
  ];
  return [
    ...pages.map((path) => ({ url: `${base}/${path}`, priority: path === "" ? 1 : 0.8 })),
    ...detail.map(({ path, date }) => ({
      url: `${base}/${path}`,
      priority: 0.6,
      ...(date && date.length === 10 ? { lastModified: date } : {}),
    })),
  ];
}
