import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="rise py-16">
      <p className="text-sm text-faint">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-muted">This page doesn&apos;t exist, or it moved.</p>
      <Link href="/" className="link mt-6 inline-block text-sm">
        ← Back home
      </Link>
    </div>
  );
}
