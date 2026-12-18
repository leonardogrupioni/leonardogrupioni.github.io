import type { Metadata } from "next";
import { PublicationItem } from "@/components/items";
import { Empty, PageHeader } from "@/components/ui";
import { getPublications } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const researchMetadata = (locale: Locale): Metadata =>
  pageMetadata({ locale, title: t(locale).research.title, description: t(locale).research.description, path: "/research/" });

export function Research({ locale }: { locale: Locale }) {
  const dict = t(locale).research;
  const pubs = getPublications(locale);
  const years = [...new Set(pubs.map((p) => p.year))].sort((a, b) => b - a);

  return (
    <>
      <PageHeader title={dict.title}>
        <p>{dict.intro}</p>
      </PageHeader>

      {pubs.length === 0 && <Empty>{dict.empty}</Empty>}

      <div className="space-y-14">
        {years.map((year, i) => (
          <section key={year} className="rise" style={{ "--i": i + 1 } as React.CSSProperties}>
            <h2 className="mb-6 text-sm text-faint tabular-nums">{year}</h2>
            <div className="space-y-8">
              {pubs
                .filter((p) => p.year === year)
                .map((p) => (
                  <PublicationItem key={p.slug} pub={p} locale={locale} showSummary />
                ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
