import { t, type Locale } from "./i18n";

/**
 * en: "2026", "Jul 2026", "Jul 15, 2026"
 * pt: "2026", "jul 2026", "15 jul 2026"
 */
export function formatDate(d: string, locale: Locale, { short = false } = {}) {
  const [y, m, day] = d.split("-");
  if (!m) return y;
  const month = t(locale).months[Number(m) - 1];
  if (!day || short) return `${month} ${y}`;
  return locale === "pt" ? `${Number(day)} ${month} ${y}` : `${month} ${Number(day)}, ${y}`;
}

export function formatRange(start: string, end: string | undefined, locale: Locale) {
  const s = formatDate(start, locale, { short: true });
  if (!end) return s;
  return `${s} – ${end === "present" ? t(locale).present : formatDate(end, locale, { short: true })}`;
}

export const isExternal = (url: string) => /^https?:\/\//.test(url) || url.startsWith("mailto:");

/** Years only: "2025", "2023–2024", "2024–now" ("2024–hoje" in Portuguese) */
export function formatYears(start: string, end: string | undefined, locale: Locale) {
  const s = start.slice(0, 4);
  if (!end) return s;
  const e = end === "present" ? t(locale).now : end.slice(0, 4);
  return s === e ? s : `${s}–${e}`;
}
