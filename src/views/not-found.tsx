import type { Metadata } from "next";
import Link from "next/link";
import { localize, t, type Locale } from "@/lib/i18n";

export const notFoundMetadata = (locale: Locale): Metadata => ({
  title: t(locale).notFound.title,
  robots: { index: false },
});

export function NotFound({ locale }: { locale: Locale }) {
  const dict = t(locale).notFound;
  return (
    <div className="rise py-16">
      <p className="text-sm text-faint">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">{dict.title}</h1>
      <p className="mt-3 text-muted">{dict.text}</p>
      <Link href={localize("/", locale)} className="link mt-6 inline-block text-sm">
        ← {dict.back}
      </Link>
    </div>
  );
}
