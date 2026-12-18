import type { Metadata } from "next";
import { PublicationItem } from "@/components/items";
import { Empty, PageHeader } from "@/components/ui";
import { getProfile, getPublications } from "@/lib/content";

export const metadata: Metadata = { title: "Research" };

export default function ResearchPage() {
  const pubs = getPublications();
  const profile = getProfile();
  const years = [...new Set(pubs.map((p) => p.year))].sort((a, b) => b - a);

  return (
    <>
      <PageHeader title="Research">
        <p>
          Deep learning for environmental monitoring, especially detecting mining and other environmental impacts in
          the Brazilian Amazon from satellite imagery, plus core questions in deep learning.
        </p>
        {profile.interests.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {profile.interests.map((t) => (
              <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs">
                {t}
              </li>
            ))}
          </ul>
        )}
      </PageHeader>

      {pubs.length === 0 && <Empty>No publications yet.</Empty>}

      <div className="space-y-12">
        {years.map((year, i) => (
          <section key={year} className="rise grid gap-4 sm:grid-cols-[4rem_1fr]" style={{ "--i": i + 1 } as React.CSSProperties}>
            <h2 className="font-mono text-sm text-faint sm:pt-0.5">{year}</h2>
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
