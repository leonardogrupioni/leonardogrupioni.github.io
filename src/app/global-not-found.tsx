import type { Metadata } from "next";
import Link from "next/link";
import { RootLayout, viewport as rootViewport } from "@/views/root";

// GitHub Pages serves one 404.html for every missing URL, so it speaks both languages.
export const metadata: Metadata = { title: "Page not found · Página não encontrada", robots: { index: false } };
export const viewport = rootViewport;

export default function GlobalNotFound() {
  return (
    <RootLayout locale="en" languageSwitch={false}>
      <div className="rise py-16">
        <p className="text-sm text-faint">404</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-3 text-muted">This page doesn&apos;t exist, or it moved.</p>
        <Link href="/" className="link mt-6 inline-block text-sm">
          ← Back home
        </Link>

        <div lang="pt-BR" className="mt-12 border-t border-line pt-8">
          <p className="font-medium">Página não encontrada</p>
          <p className="mt-2 text-muted">Esta página não existe ou mudou de endereço.</p>
          <Link href="/pt/" className="link mt-4 inline-block text-sm">
            ← Voltar ao início
          </Link>
        </div>
      </div>
    </RootLayout>
  );
}
