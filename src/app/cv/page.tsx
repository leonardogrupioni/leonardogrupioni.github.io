import type { Metadata } from "next";
import { Links, PageHeader, Section, SmartLink } from "@/components/ui";
import { getCV, getProfile } from "@/lib/content";
import { formatDate, formatRange } from "@/lib/format";
import type { CV } from "@/lib/schemas";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "CV",
  description:
    "Curriculum vitae of Leonardo Grupioni: co-founder and CPO at Peacore, M.Sc. student at POLI-USP, B.S. in Computer Science from PUC-SP.",
  path: "/cv/",
});

type Item = CV["education"][number];

function Entry({ item, nested = false }: { item: Item; nested?: boolean }) {
  return (
    <div className={nested ? "border-l border-line pl-4" : ""}>
      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="font-medium">{item.title}</h3>
        <span className="shrink-0 text-sm text-faint tabular-nums">{formatRange(item.start, item.end)}</span>
      </div>
      <p className="text-sm text-muted">
        {item.orgUrl ? (
          <SmartLink href={item.orgUrl} className="link">
            {item.org}
          </SmartLink>
        ) : (
          item.org
        )}
        {item.location && <span className="text-faint"> · {item.location}</span>}
      </p>
      {item.summary && <p className="mt-2 text-sm leading-relaxed">{item.summary}</p>}
      {item.bullets.length > 0 && (
        <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
          {item.bullets.map((b) => (
            <li key={b} className="relative pl-4 before:absolute before:left-0 before:text-faint before:content-['–']">
              {b}
            </li>
          ))}
        </ul>
      )}
      <Links links={item.links} />
    </div>
  );
}

export default function CVPage() {
  const cv = getCV();
  const profile = getProfile();

  return (
    <>
      <PageHeader title="Curriculum Vitae">
        <p>
          {profile.fullName} · {profile.location}
        </p>
        {profile.resume && (
          <p className="mt-2">
            <SmartLink href={profile.resume} className="link text-[var(--fg)]">
              Download PDF
            </SmartLink>
          </p>
        )}
      </PageHeader>

      <Section title="Experience" i={1}>
        <div className="space-y-10">
          {cv.experience.map((e) => (
            <div key={e.title + e.org} className="space-y-6">
              <Entry item={e} />
              {e.children.map((c) => (
                <Entry key={c.title + c.org} item={c} nested />
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Education" i={2}>
        <div className="space-y-8">
          {cv.education.map((e) => (
            <Entry key={e.title} item={e} />
          ))}
        </div>
      </Section>

      {cv.awards.length > 0 && (
        <Section title="Honors & awards" i={3}>
          <ul className="space-y-2.5">
            {cv.awards.map((a) => (
              <li key={a.title} className="flex items-baseline justify-between gap-4">
                <span>
                  {a.title}
                  {a.org && <span className="text-muted"> · {a.org}</span>}
                </span>
                <span className="shrink-0 text-sm text-faint tabular-nums">{formatDate(a.date)}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {cv.activities.length > 0 && (
        <Section title="Activities" i={4}>
          <div className="space-y-6">
            {cv.activities.map((e) => (
              <Entry key={e.title + e.org} item={e} />
            ))}
          </div>
        </Section>
      )}

      {cv.skills.length > 0 && (
        <Section title="Skills" i={5}>
          <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[11rem_1fr]">
            {cv.skills.map((s) => (
              <div key={s.group} className="contents">
                <dt className="text-muted">{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
            {cv.languages.length > 0 && (
              <div className="contents">
                <dt className="text-muted">Spoken languages</dt>
                <dd>{cv.languages.join(", ")}</dd>
              </div>
            )}
          </dl>
        </Section>
      )}
    </>
  );
}
