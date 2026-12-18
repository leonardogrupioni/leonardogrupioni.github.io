import type { Metadata } from "next";
import { WritingItem } from "@/components/items";
import { Empty, PageHeader } from "@/components/ui";
import { getWriting } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Writing",
  description:
    "Notes and articles by Leonardo Grupioni on deep learning, software and building products.",
  path: "/writing/",
});

export default function WritingPage() {
  const posts = getWriting();

  return (
    <>
      <PageHeader title="Writing">
        <p>Notes and articles on deep learning, software and building products.</p>
      </PageHeader>
      {posts.length === 0 ? (
        <Empty>Nothing published yet.</Empty>
      ) : (
        <ul className="rise -my-2.5" style={{ "--i": 1 } as React.CSSProperties}>
          {posts.map((p) => (
            <WritingItem key={p.slug} post={p} />
          ))}
        </ul>
      )}
    </>
  );
}
