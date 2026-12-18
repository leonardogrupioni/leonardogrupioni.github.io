import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import YAML from "yaml";
import type { z } from "zod";
import {
  cvSchema,
  newsSchema,
  profileSchema,
  projectSchema,
  publicationSchema,
  talkSchema,
  writingSchema,
} from "./schemas";

const CONTENT = path.join(process.cwd(), "content");
const isProd = process.env.NODE_ENV === "production";

export type Entry<T> = T & { slug: string; body: string; hasBody: boolean };

/**
 * Reads every `content/<dir>/*.md` file, validates its frontmatter and returns it
 * sorted newest first. Files starting with "_" (templates) are ignored, and
 * `draft: true` entries only show up in `npm run dev`.
 */
function collection<S extends z.ZodType<{ draft: boolean }>>(dir: string, schema: S, sortKey: (e: z.infer<S>) => string) {
  const folder = path.join(CONTENT, dir);
  if (!fs.existsSync(folder)) return [] as Entry<z.infer<S>>[];

  return fs
    .readdirSync(folder)
    .filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(folder, file), "utf8");
      const { data, content } = matter(raw);
      const parsed = schema.safeParse(data);
      if (!parsed.success) {
        const issues = parsed.error.issues.map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`).join("\n");
        throw new Error(`Invalid frontmatter in content/${dir}/${file}:\n${issues}`);
      }
      return {
        ...parsed.data,
        slug: file.replace(/\.mdx?$/, ""),
        body: content,
        hasBody: content.trim().length > 0,
      } as Entry<z.infer<S>>;
    })
    .filter((e) => !(isProd && e.draft))
    .sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
}

function data<S extends z.ZodType>(file: string, schema: S): z.infer<S> {
  const raw = fs.readFileSync(path.join(CONTENT, file), "utf8");
  const parsed = schema.safeParse(YAML.parse(raw));
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`).join("\n");
    throw new Error(`Invalid data in content/${file}:\n${issues}`);
  }
  return parsed.data;
}

export const getProjects = () => collection("projects", projectSchema, (p) => p.endDate === "present" ? "9999" : (p.endDate ?? p.date));
export const getPublications = () => collection("publications", publicationSchema, (p) => `${p.year}-${p.date ?? ""}`);
export const getWriting = () => collection("writing", writingSchema, (w) => w.date);
export const getTalks = () => collection("talks", talkSchema, (t) => t.date);

export const getProfile = () => data("profile.yaml", profileSchema);
export const getNews = () => [...data("news.yaml", newsSchema)].sort((a, b) => b.date.localeCompare(a.date));
export const getCV = () => data("cv.yaml", cvSchema);

/**
 * Static export needs at least one path per dynamic route. When a collection has no
 * pages yet, emit a placeholder that renders the 404 page.
 */
export const PLACEHOLDER = "__empty";
export function staticParams(entries: { slug: string; hasBody: boolean }[]) {
  const params = entries.filter((e) => e.hasBody).map((e) => ({ slug: e.slug }));
  return params.length ? params : [{ slug: PLACEHOLDER }];
}
