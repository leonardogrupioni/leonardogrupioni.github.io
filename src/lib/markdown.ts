import type { Root } from "hast";
import { unified, type Plugin } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { localize, type Locale } from "./i18n";

type Node = { type: string; tagName?: string; properties?: Record<string, unknown>; children?: Node[] };

/** Points internal links ("/research/x/") at the Portuguese pages ("/pt/research/x/") when needed. */
function localizeLinks(node: Node, locale: Locale) {
  if (node.tagName === "a" && typeof node.properties?.href === "string") {
    node.properties.href = localize(node.properties.href, locale);
  }
  node.children?.forEach((c) => localizeLinks(c, locale));
}

const rehypeLocalize: Plugin<[], Root> = () => (tree, file) =>
  localizeLinks(tree as Node, (file.data as { locale?: Locale }).locale ?? "en");

const full = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeSlug)
  .use(rehypeKatex)
  .use(rehypePrettyCode, { theme: { light: "github-light", dark: "github-dark" }, keepBackground: false })
  .use(rehypeLocalize)
  .use(rehypeStringify, { allowDangerousHtml: true });

const inline = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeLocalize)
  .use(rehypeStringify);

/** Full Markdown (GFM, math with $...$, highlighted code blocks) to HTML. */
export async function renderMarkdown(md: string, locale: Locale) {
  return String(await full.process({ value: md, data: { locale } }));
}

/** One-line Markdown (links, bold, italics) without the wrapping <p>. */
export async function renderInline(md: string, locale: Locale) {
  return String(await inline.process({ value: md, data: { locale } }))
    .trim()
    .replace(/^<p>([\s\S]*)<\/p>$/, "$1");
}
