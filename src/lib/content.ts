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
  type Localized,
  type Resolve,
} from "./schemas";
import type { Locale } from "./i18n";

const CONTENT = path.join(process.cwd(), "content");
const isProd = process.env.NODE_ENV === "production";

export type Entry<T> = T & {
  slug: string;
  body: string;
  hasBody: boolean;
  /** Language the body is written in: "en" when a Portuguese page falls back to the English body. */
  bodyLang: Locale;
};

const isLocalized = (v: unknown): v is Localized =>
  typeof v === "object" && v !== null && !Array.isArray(v) && Object.keys(v).sort().join() === "en,pt";

/** Replaces every `{ en, pt }` value with the string for `locale`. */
export function resolve<T>(value: T, locale: Locale): Resolve<T> {
  if (isLocalized(value)) return value[locale] as Resolve<T>;
  if (Array.isArray(value)) return value.map((v) => resolve(v, locale)) as Resolve<T>;
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v, locale)])) as Resolve<T>;
  }
  return value as Resolve<T>;
}

function issues(error: z.ZodError) {
  return error.issues.map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`).join("\n");
}

/**
 * Reads every `content/<dir>/*.md` file, validates its frontmatter and returns it in one
 * language, sorted newest first. `<slug>.pt.md` holds the Portuguese body (its frontmatter, if
 * any, overrides the English one). Files starting with "_" (templates) are ignored, and
 * `draft: true` entries only show up in `npm run dev`.
 */
function collection<S extends z.ZodType<{ draft: boolean }>>(
  dir: string,
  schema: S,
  locale: Locale,
  sortKey: (e: Resolve<z.infer<S>>) => string,
) {
  type Out = Entry<Resolve<z.infer<S>>>;
  const folder = path.join(CONTENT, dir);
  if (!fs.existsSync(folder)) return [] as Out[];

  const files = fs.readdirSync(folder).filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_"));
  const read = (file: string) => matter(fs.readFileSync(path.join(folder, file), "utf8"));

  for (const file of files.filter((f) => /\.pt\.mdx?$/.test(f))) {
    if (!files.includes(file.replace(/\.pt(\.mdx?)$/, "$1"))) {
      throw new Error(`content/${dir}/${file} has no English file next to it (expected ${file.replace(".pt.", ".")}).`);
    }
  }

  return files
    .filter((f) => !/\.pt\.mdx?$/.test(f))
    .map((file): Out => {
      const slug = file.replace(/\.mdx?$/, "");
      const ptFile = files.find((f) => f === `${slug}.pt.md` || f === `${slug}.pt.mdx`);
      const en = read(file);
      const pt = locale === "pt" && ptFile ? read(ptFile) : null;

      const parsed = schema.safeParse(pt ? { ...en.data, ...pt.data } : en.data);
      if (!parsed.success) {
        throw new Error(`Invalid frontmatter in content/${dir}/${pt ? `${file} + ${ptFile}` : file}:\n${issues(parsed.error)}`);
      }
      const translated = pt !== null && pt.content.trim().length > 0;
      const body = translated ? pt.content : en.content;
      return {
        ...(resolve(parsed.data, locale) as object),
        slug,
        body,
        hasBody: en.content.trim().length > 0 || translated,
        bodyLang: translated ? "pt" : "en",
      } as Out;
    })
    .filter((e) => !(isProd && e.draft))
    .sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
}

function data<S extends z.ZodType>(file: string, schema: S, locale: Locale): Resolve<z.infer<S>> {
  const raw = fs.readFileSync(path.join(CONTENT, file), "utf8");
  const parsed = schema.safeParse(YAML.parse(raw));
  if (!parsed.success) throw new Error(`Invalid data in content/${file}:\n${issues(parsed.error)}`);
  return resolve(parsed.data, locale);
}

export const getProjects = (locale: Locale = "en") =>
  collection("projects", projectSchema, locale, (p) => (p.endDate === "present" ? "9999" : (p.endDate ?? p.date)));
export const getPublications = (locale: Locale = "en") =>
  collection("publications", publicationSchema, locale, (p) => `${p.year}-${p.date ?? ""}`);
export const getWriting = (locale: Locale = "en") => collection("writing", writingSchema, locale, (w) => w.date);
export const getTalks = (locale: Locale = "en") => collection("talks", talkSchema, locale, (t) => t.date);

export const getProfile = (locale: Locale = "en") => data("profile.yaml", profileSchema, locale);
export const getNews = (locale: Locale = "en") =>
  [...data("news.yaml", newsSchema, locale)].sort((a, b) => b.date.localeCompare(a.date));
export const getCV = (locale: Locale = "en") => data("cv.yaml", cvSchema, locale);

/**
 * Static export needs at least one path per dynamic route. When a collection has no
 * pages yet, emit a placeholder that renders the 404 page.
 */
export const PLACEHOLDER = "__empty";
export function staticParams(entries: { slug: string; hasBody: boolean }[]) {
  const params = entries.filter((e) => e.hasBody).map((e) => ({ slug: e.slug }));
  return params.length ? params : [{ slug: PLACEHOLDER }];
}
