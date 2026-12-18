import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { BackLink, Prose } from "@/components/ui";
import { getProfile, getWriting, staticParams } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { renderMarkdown } from "@/lib/markdown";
import { pageMetadata, plain } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => staticParams(getWriting().filter((p) => !p.externalUrl));

const find = (slug: string) => getWriting().find((p) => p.slug === slug && p.hasBody && !p.externalUrl);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = find((await params).slug);
  return post
    ? pageMetadata({
        title: post.title,
        description: post.summary ?? plain(post.body),
        path: `/writing/${post.slug}/`,
        type: "article",
        publishedTime: post.date,
      })
    : {};
}

export default async function PostPage({ params }: Props) {
  const post = find((await params).slug);
  if (!post) notFound();
  const html = await renderMarkdown(post.body);
  const profile = getProfile();

  return (
    <article className="rise" lang={post.lang}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          url: `${profile.url}/writing/${post.slug}/`,
          datePublished: post.date,
          author: { "@type": "Person", name: profile.fullName, url: profile.url },
          ...(post.summary ? { description: post.summary } : {}),
          inLanguage: post.lang ?? "en",
          keywords: post.tags.join(", "),
        }}
      />
      <BackLink href="/writing/" label="Writing" />
      <header className="mb-10">
        <h1 className="text-3xl leading-tight font-semibold tracking-tight text-balance">{post.title}</h1>
        <p className="mt-3 text-sm text-faint">
          {formatDate(post.date)}
          {post.tags.length > 0 && <> · {post.tags.join(", ")}</>}
        </p>
      </header>
      <Prose html={html} />
    </article>
  );
}
