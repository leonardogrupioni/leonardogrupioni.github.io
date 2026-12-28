import type { Metadata } from "next";
import { PublicationItem } from "@/components/items";
import { Empty, PageHeader } from "@/components/ui";
import { getPublications } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import { PUBLICATION_AREAS } from "@/lib/schemas";
import { pageMetadata } from "@/lib/seo";

export const researchMetadata = (locale: Locale): Metadata =>
  pageMetadata({ locale, title: t(locale).research.title, description: t(locale).research.description, path: "/research/" });

export function Research({ locale }: { locale: Locale }) {
  const dict = t(locale).research;
  const pubs = getPublications(locale);
  const areas = PUBLICATION_AREAS.map((area) => ({
    area,
    ...dict.areas[area],
    pubs: pubs.filter((p) => p.area === area),
  })).filter((a) => a.pubs.length > 0);

  return (
    <>
      <PageHeader title={dict.title}>
        <p>{dict.intro}</p>
      </PageHeader>

      {pubs.length === 0 && <Empty>{dict.empty}</Empty>}

      <div className="space-y-16">
        {areas.map(({ area, title, intro, pubs }, i) => (
          <section key={area} className="rise" style={{ "--i": i + 1 } as React.CSSProperties}>
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            <p className="mt-2 mb-8 leading-relaxed text-muted">{intro}</p>
            <div className="space-y-10">
              {pubs.map((p) => (
                <PublicationItem key={p.slug} pub={p} locale={locale} showSummary />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
