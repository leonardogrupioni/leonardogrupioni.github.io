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
  const detail = [
    ...getPublications().filter((p) => p.hasBody).map((p) => `research/${p.slug}/`),
    ...getProjects().filter((p) => p.hasBody).map((p) => `projects/${p.slug}/`),
    ...getWriting().filter((p) => p.hasBody && !p.externalUrl).map((p) => `writing/${p.slug}/`),
  ];
  return [...pages, ...detail].map((path) => ({ url: `${base}/${path}` }));
}
