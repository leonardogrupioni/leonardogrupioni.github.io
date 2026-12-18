import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { BackLink, Prose } from "@/components/ui";
import { getProfile, getWriting, staticParams } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { HTML_LANG, localize, t, type Locale } from "@/lib/i18n";
import { renderMarkdown } from "@/lib/markdown";
import { pageMetadata, plain } from "@/lib/seo";
import type { SlugProps } from "./project";

export const postParams = () => staticParams(getWriting().filter((p) => !p.externalUrl));

const find = (slug: string, locale: Locale) =>
  getWriting(locale).find((p) => p.slug === slug && p.hasBody && !p.externalUrl);

export async function postMetadata({ params }: SlugProps, locale: Locale): Promise<Metadata> {
  const post = find((await params).slug, locale);
  return post
    ? pageMetadata({
        locale,
        title: post.title,
        description: post.summary ?? plain(post.body),
        path: `/writing/${post.slug}/`,
        type: "article",
        publishedTime: post.date,
      })
    : {};
}

export async function PostPage({ params, locale }: SlugProps & { locale: Locale }) {
  const post = find((await params).slug, locale);
  if (!post) notFound();
  const html = await renderMarkdown(post.body, locale);
  const profile = getProfile(locale);
  const dict = t(locale);
  // A post written in one language keeps that language on both sites (`lang` in its frontmatter).
  const lang = post.lang ?? HTML_LANG[post.bodyLang];

  return (
    <article className="rise">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          url: `${profile.url}${localize(`/writing/${post.slug}/`, locale)}`,
          datePublished: post.date,
          author: { "@type": "Person", name: profile.fullName, url: profile.url },
          ...(post.summary ? { description: post.summary } : {}),
          inLanguage: lang,
          keywords: post.tags.join(", "),
        }}
      />
      <BackLink href={localize("/writing/", locale)} label={dict.writing.title} />
      <div lang={lang !== HTML_LANG[locale] ? lang : undefined}>
        <header className="mb-10">
          <h1 className="text-3xl leading-tight font-semibold tracking-tight text-balance">{post.title}</h1>
          <p className="mt-3 text-sm text-faint">
            {formatDate(post.date, locale)}
            {post.tags.length > 0 && <> · {post.tags.join(", ")}</>}
          </p>
        </header>
        <Prose html={html} />
      </div>
    </article>
  );
}
