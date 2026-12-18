const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026" -> "2026", "2026-07" -> "Jul 2026", "2026-07-15" -> "Jul 15, 2026" */
export function formatDate(d: string, { short = false } = {}) {
  const [y, m, day] = d.split("-");
  if (!m) return y;
  const month = MONTHS[Number(m) - 1];
  if (!day || short) return `${month} ${y}`;
  return `${month} ${Number(day)}, ${y}`;
}

export function formatRange(start: string, end?: string) {
  const s = formatDate(start, { short: true });
  if (!end) return s;
  return `${s} – ${end === "present" ? "Present" : formatDate(end, { short: true })}`;
}

export const isExternal = (url: string) => /^https?:\/\//.test(url) || url.startsWith("mailto:");

/** Years only: "2025", "2023–2024", "2024–now" */
export function formatYears(start: string, end?: string) {
  const s = start.slice(0, 4);
  if (!end) return s;
  const e = end === "present" ? "now" : end.slice(0, 4);
  return s === e ? s : `${s}–${e}`;
}
