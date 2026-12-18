import type { Metadata } from "next";
import { TalkItem } from "@/components/items";
import { Empty, PageHeader } from "@/components/ui";
import { getTalks } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Talks & events",
  description:
    "Talks, paper presentations, hackathons and events with Leonardo Grupioni.",
  path: "/talks/",
});

export default function TalksPage() {
  const talks = getTalks();

  return (
    <>
      <PageHeader title="Talks & events">
        <p>Presentations, conferences, hackathons and events I took part in.</p>
      </PageHeader>
      {talks.length === 0 ? (
        <Empty>Nothing here yet.</Empty>
      ) : (
        <ul className="rise -my-2 space-y-2" style={{ "--i": 1 } as React.CSSProperties}>
          {talks.map((t) => (
            <TalkItem key={t.slug} talk={t} />
          ))}
        </ul>
      )}
    </>
  );
}
