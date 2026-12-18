import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";

const full = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeSlug)
  .use(rehypeKatex)
  .use(rehypePrettyCode, { theme: { light: "github-light", dark: "github-dark" }, keepBackground: false })
  .use(rehypeStringify, { allowDangerousHtml: true });

const inline = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeStringify);

/** Full Markdown (GFM, math with $...$, highlighted code blocks) to HTML. */
export async function renderMarkdown(md: string) {
  return String(await full.process(md));
}

/** One-line Markdown (links, bold, italics) without the wrapping <p>. */
export async function renderInline(md: string) {
  return String(await inline.process(md)).trim().replace(/^<p>([\s\S]*)<\/p>$/, "$1");
}
