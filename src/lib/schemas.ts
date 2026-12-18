import { z } from "zod";

/**
 * Dates are written as "YYYY", "YYYY-MM" or "YYYY-MM-DD".
 * YAML turns full dates into Date objects, so normalize them back to strings.
 */
export const dateString = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : typeof v === "number" ? String(v) : v),
  z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'Use "YYYY", "YYYY-MM" or "YYYY-MM-DD"'),
);

export const link = z.object({
  label: z.string(),
  url: z.string(),
});

const base = {
  title: z.string(),
  draft: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
  links: z.array(link).default([]),
};

export const projectSchema = z.object({
  ...base,
  summary: z.string(),
  date: dateString,
  endDate: z.union([dateString, z.literal("present")]).optional(),
  /** Where it was built: "Peacore", "PUC-SP", "Personal"... */
  context: z.string().optional(),
  role: z.string().optional(),
  stack: z.array(z.string()).default([]),
  highlight: z.string().optional(),
  featured: z.boolean().default(false),
  image: z.string().optional(),
});

export const publicationSchema = z.object({
  ...base,
  authors: z.array(z.string()).default([]),
  /** Short venue label shown in lists, e.g. "WCAMA @ CSBC 2026". */
  venue: z.string(),
  venueFull: z.string().optional(),
  year: z.number(),
  date: dateString.optional(),
  type: z.enum(["conference", "workshop", "journal", "thesis", "preprint", "manuscript"]),
  status: z.enum(["published", "accepted", "under-review", "in-preparation"]).default("published"),
  award: z.string().optional(),
  /** Small extra note, e.g. "Co-author" or "Targeting ICML 2027". */
  note: z.string().optional(),
  summary: z.string().optional(),
  bibtex: z.string().optional(),
  featured: z.boolean().default(false),
});

export const writingSchema = z.object({
  ...base,
  date: dateString,
  summary: z.string().optional(),
  /** If set, the post lives elsewhere (Medium, LinkedIn, a magazine...) and the list links out. */
  externalUrl: z.string().optional(),
  publisher: z.string().optional(),
  lang: z.string().optional(),
});

export const talkSchema = z.object({
  ...base,
  event: z.string(),
  date: dateString,
  location: z.string().optional(),
  /** "Speaker", "Presenter", "Organizer", "Winner", "Author"... */
  role: z.string().optional(),
  summary: z.string().optional(),
});

export const profileSchema = z.object({
  name: z.string(),
  fullName: z.string(),
  tagline: z.string(),
  location: z.string(),
  email: z.string().optional(),
  avatar: z.string(),
  resume: z.string().optional(),
  url: z.string(),
  description: z.string(),
  bio: z.string(),
  roles: z.array(z.object({ title: z.string(), org: z.string(), url: z.string().optional() })).default([]),
  interests: z.array(z.string()).default([]),
  socials: z.array(link).default([]),
});

export const newsSchema = z.array(z.object({ date: dateString, text: z.string() }));

const cvEntry = z.object({
  title: z.string(),
  org: z.string(),
  orgUrl: z.string().optional(),
  location: z.string().optional(),
  start: dateString,
  end: z.union([dateString, z.literal("present")]).optional(),
  summary: z.string().optional(),
  bullets: z.array(z.string()).default([]),
  links: z.array(link).default([]),
});

export const cvSchema = z.object({
  experience: z.array(cvEntry.extend({ children: z.array(cvEntry).default([]) })).default([]),
  education: z.array(cvEntry).default([]),
  activities: z.array(cvEntry).default([]),
  awards: z.array(z.object({ title: z.string(), org: z.string().optional(), date: dateString })).default([]),
  skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })).default([]),
  languages: z.array(z.string()).default([]),
});

export type Project = z.infer<typeof projectSchema>;
export type Publication = z.infer<typeof publicationSchema>;
export type Writing = z.infer<typeof writingSchema>;
export type Talk = z.infer<typeof talkSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type News = z.infer<typeof newsSchema>;
export type CV = z.infer<typeof cvSchema>;
