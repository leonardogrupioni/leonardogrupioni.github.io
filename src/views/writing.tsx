import type { Metadata } from "next";
import { WritingItem } from "@/components/items";
import { Empty, PageHeader } from "@/components/ui";
import { getWriting } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const writingMetadata = (locale: Locale): Metadata =>
  pageMetadata({ locale, title: t(locale).writing.title, description: t(locale).writing.description, path: "/writing/" });

export function WritingList({ locale }: { locale: Locale }) {
  const dict = t(locale).writing;
  const posts = getWriting(locale);

  return (
    <>
      <PageHeader title={dict.title}>
        <p>{dict.intro}</p>
      </PageHeader>
      {posts.length === 0 ? (
        <Empty>{dict.empty}</Empty>
      ) : (
        <ul className="rise -my-2.5" style={{ "--i": 1 } as React.CSSProperties}>
          {posts.map((p) => (
            <WritingItem key={p.slug} post={p} locale={locale} />
          ))}
        </ul>
      )}
    </>
  );
}
