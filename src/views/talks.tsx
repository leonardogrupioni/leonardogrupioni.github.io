import type { Metadata } from "next";
import { TalkItem } from "@/components/items";
import { Empty, PageHeader } from "@/components/ui";
import { getTalks } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const talksMetadata = (locale: Locale): Metadata =>
  pageMetadata({ locale, title: t(locale).talks.title, description: t(locale).talks.description, path: "/talks/" });

export function Talks({ locale }: { locale: Locale }) {
  const dict = t(locale).talks;
  const talks = getTalks(locale);

  return (
    <>
      <PageHeader title={dict.title}>
        <p>{dict.intro}</p>
      </PageHeader>
      {talks.length === 0 ? (
        <Empty>{dict.empty}</Empty>
      ) : (
        <ul className="rise -my-2 space-y-2" style={{ "--i": 1 } as React.CSSProperties}>
          {talks.map((talk) => (
            <TalkItem key={talk.slug} talk={talk} locale={locale} />
          ))}
        </ul>
      )}
    </>
  );
}
