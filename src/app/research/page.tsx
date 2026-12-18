import type { Metadata } from "next";
import { PublicationItem } from "@/components/items";
import { Empty, PageHeader } from "@/components/ui";
import { getPublications } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Research",
  description:
    "Publications by Leonardo Grupioni on deep learning for environmental monitoring in the Amazon, mining detection from satellite imagery, robustness and test-time training.",
  path: "/research/",
});

export default function ResearchPage() {
  const pubs = getPublications();
  const years = [...new Set(pubs.map((p) => p.year))].sort((a, b) => b - a);

  return (
    <>
      <PageHeader title="Research">
        <p>
          Deep learning for environmental monitoring, especially detecting mining and other environmental impacts in
          the Brazilian Amazon from satellite imagery, plus core questions in deep learning such as test-time
          training, robustness and AI-generated image detection.
        </p>
      </PageHeader>

      {pubs.length === 0 && <Empty>No publications yet.</Empty>}

      <div className="space-y-14">
        {years.map((year, i) => (
          <section key={year} className="rise" style={{ "--i": i + 1 } as React.CSSProperties}>
            <h2 className="mb-6 text-sm text-faint tabular-nums">{year}</h2>
            <div className="space-y-8">
              {pubs
                .filter((p) => p.year === year)
                .map((p) => (
                  <PublicationItem key={p.slug} pub={p} showSummary />
                ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
