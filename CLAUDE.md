# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Leonardo Grupioni's personal portfolio site (`leogrupioni.com`). Next.js App Router with `output: "export"`, Tailwind CSS v4, TypeScript. Content is Markdown/YAML in `content/`; see README.md for the editing guide.

## Commands

- `npm run dev`: dev server (drafts visible).
- `npm run build`: static export to `out/`. Also validates all content (zod) and type-checks. There is no test suite or linter; a clean build is the check.
- `npm run typecheck`: `tsc --noEmit`.

## Architecture

- `content/`: the only place content changes. Collections (`projects/`, `publications/`, `writing/`, `talks/`) are `*.md` with frontmatter; `profile.yaml`, `news.yaml`, `cv.yaml` hold structured data. Files starting with `_` are templates and are ignored.
- `src/lib/schemas.ts`: zod schema for every collection and data file. Adding a frontmatter field means adding it here.
- `src/lib/content.ts`: loaders (`getProjects()`, etc.), sorted newest first, drafts dropped in production. `staticParams()` emits a placeholder slug when a collection has no detail pages, because static export rejects an empty `generateStaticParams`.
- `src/lib/markdown.ts`: unified pipeline (GFM, KaTeX math, rehype-pretty-code with light/dark themes).
- `src/app/`: routes. Detail pages exist only for entries with a non-empty Markdown body.
- `src/components/`: `ui.tsx` (primitives), `items.tsx` (list items/cards), header and theme toggle.
- Styling: CSS variables in `src/app/globals.css` (`--bg`, `--fg`, `--muted`, `--faint`, `--line`, `--surface`, `--color-accent`), dark mode via `next-themes` class strategy.

## Deployment

- `.github/workflows/deploy.yml` builds and publishes `out/` to GitHub Pages on every push to `main`. The repo's Pages source must be set to "GitHub Actions".
- `CNAME` contains `leogrupioni.com`. Keep it at the repo root and don't change it; the workflow copies it into `out/`.
- All internal links use trailing slashes (`trailingSlash: true`).

## Assets

- `public/img/leonardo.jpg` (web avatar, 640px) and `public/img/leonardo.png` (original).
- `public/docs/Resume.pdf` and `public/docs/diploma_puc.pdf`, linked from the home page and the CV.

## Commits

Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `ci:`...), no co-author or Claude attribution.
