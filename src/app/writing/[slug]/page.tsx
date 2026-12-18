import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink, Prose, Tag } from "@/components/ui";
import { getWriting, staticParams } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { renderMarkdown } from "@/lib/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => staticParams(getWriting().filter((p) => !p.externalUrl));

const find = (slug: string) => getWriting().find((p) => p.slug === slug && p.hasBody && !p.externalUrl);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = find((await params).slug);
  return post
    ? { title: post.title, description: post.summary, openGraph: { type: "article", publishedTime: post.date } }
    : {};
}

export default async function PostPage({ params }: Props) {
  const post = find((await params).slug);
  if (!post) notFound();
  const html = await renderMarkdown(post.body);

  return (
    <article className="rise" lang={post.lang}>
      <BackLink href="/writing/" label="Writing" />
      <header className="mb-10">
        <h1 className="text-3xl leading-tight font-semibold tracking-tight text-balance">{post.title}</h1>
        <p className="mt-3 font-mono text-xs text-faint">
          {formatDate(post.date)}
          {post.tags.length > 0 && <> · {post.tags.join(", ")}</>}
        </p>
      </header>
      <Prose html={html} />
      {post.tags.length > 0 && (
        <footer className="mt-12 border-t border-line pt-6">
          <Tag>Filed under {post.tags.join(", ")}</Tag>
        </footer>
      )}
    </article>
  );
}
