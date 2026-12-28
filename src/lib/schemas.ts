import { z } from "zod";

/**
 * Dates are written as "YYYY", "YYYY-MM" or "YYYY-MM-DD".
 * YAML turns full dates into Date objects, so normalize them back to strings.
 */
export const dateString = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : typeof v === "number" ? String(v) : v),
  z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'Use "YYYY", "YYYY-MM" or "YYYY-MM-DD"'),
);

/**
 * Text shown on the site. Write a plain string when it reads the same in both languages,
 * or `{ en: "...", pt: "..." }` to translate it.
 */
export const text = z.union([z.string(), z.object({ en: z.string(), pt: z.string() }).strict()]);

export type Localized = { en: string; pt: string };
/** The type of a parsed entry once every `{ en, pt }` has been replaced by one language. */
export type Resolve<T> = T extends Localized
  ? string
  : T extends (infer U)[]
    ? Resolve<U>[]
    : T extends object
      ? { [K in keyof T]: Resolve<T[K]> }
      : T;

export const link = z.object({
  label: text,
  url: z.string(),
});

const base = {
  title: text,
  draft: z.boolean().default(false),
  tags: z.array(text).default([]),
  links: z.array(link).default([]),
};

/** Sections of the research page, in display order. Their texts live in i18n.ts. */
export const PUBLICATION_AREAS = ["amazon", "security"] as const;

export const projectSchema = z.object({
  ...base,
  summary: text,
  date: dateString,
  endDate: z.union([dateString, z.literal("present")]).optional(),
  /** Where it was built: "Peacore", "PUC-SP", "Personal"... */
  context: text.optional(),
  role: text.optional(),
  stack: z.array(z.string()).default([]),
  highlight: text.optional(),
  featured: z.boolean().default(false),
  image: z.string().optional(),
});

export const publicationSchema = z.object({
  ...base,
  authors: z.array(z.string()).default([]),
  /** Short venue label shown in lists, e.g. "WCAMA @ CSBC 2026". */
  venue: text,
  venueFull: text.optional(),
  /** Section of the research page. */
  area: z.enum(PUBLICATION_AREAS),
  year: z.number(),
  date: dateString.optional(),
  type: z.enum(["conference", "workshop", "journal", "thesis", "preprint", "manuscript"]),
  status: z.enum(["published", "accepted", "under-review", "in-preparation"]).default("published"),
  award: text.optional(),
  /** Small extra note, e.g. "Co-author" or "Targeting ICML 2027". */
  note: text.optional(),
  summary: text.optional(),
  bibtex: z.string().optional(),
  featured: z.boolean().default(false),
});

export const writingSchema = z.object({
  ...base,
  date: dateString,
  summary: text.optional(),
  /** If set, the post lives elsewhere (Medium, LinkedIn, a magazine...) and the list links out. */
  externalUrl: z.string().optional(),
  publisher: text.optional(),
  lang: z.string().optional(),
});

export const talkSchema = z.object({
  ...base,
  event: text,
  date: dateString,
  location: text.optional(),
  /** "Speaker", "Presenter", "Organizer", "Winner", "Author"... */
  role: text.optional(),
  summary: text.optional(),
});

export const profileSchema = z.object({
  name: z.string(),
  fullName: z.string(),
  tagline: text,
  location: text,
  email: z.string().optional(),
  avatar: z.string(),
  /** Photo for the light theme. Without it, `avatar` is used in both. */
  avatarLight: z.string().optional(),
  resume: z.string().optional(),
  url: z.string(),
  description: text,
  bio: text,
  roles: z.array(z.object({ title: text, org: text, url: z.string().optional() })).default([]),
  socials: z.array(link).default([]),
});

export const newsSchema = z.array(z.object({ date: dateString, text }));

const cvEntry = z.object({
  title: text,
  org: text,
  orgUrl: z.string().optional(),
  location: text.optional(),
  start: dateString,
  end: z.union([dateString, z.literal("present")]).optional(),
  summary: text.optional(),
  bullets: z.array(text).default([]),
  links: z.array(link).default([]),
});

export const cvSchema = z.object({
  experience: z.array(cvEntry.extend({ children: z.array(cvEntry).default([]) })).default([]),
  education: z.array(cvEntry).default([]),
  activities: z.array(cvEntry).default([]),
  awards: z.array(z.object({ title: text, org: text.optional(), date: dateString })).default([]),
  skills: z.array(z.object({ group: text, items: z.array(text) })).default([]),
  languages: z.array(text).default([]),
});

export type Project = Resolve<z.infer<typeof projectSchema>>;
export type Publication = Resolve<z.infer<typeof publicationSchema>>;
export type Writing = Resolve<z.infer<typeof writingSchema>>;
export type Talk = Resolve<z.infer<typeof talkSchema>>;
export type Profile = Resolve<z.infer<typeof profileSchema>>;
export type News = Resolve<z.infer<typeof newsSchema>>;
export type CV = Resolve<z.infer<typeof cvSchema>>;
