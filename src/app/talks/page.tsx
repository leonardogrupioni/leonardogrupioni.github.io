import type { Metadata } from "next";
import { TalkItem } from "@/components/items";
import { Empty, PageHeader } from "@/components/ui";
import { getTalks } from "@/lib/content";

export const metadata: Metadata = { title: "Talks & events" };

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
        <ul className="rise -my-2.5 divide-y divide-[var(--line)]" style={{ "--i": 1 } as React.CSSProperties}>
          {talks.map((t) => (
            <TalkItem key={t.slug} talk={t} />
          ))}
        </ul>
      )}
    </>
  );
}
