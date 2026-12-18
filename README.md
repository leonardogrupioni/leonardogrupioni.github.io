# leogrupioni.com

Personal site and portfolio of Leonardo Grupioni. Next.js (static export) + Tailwind, deployed to GitHub Pages.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000, also shows drafts
npm run build      # static site in ./out
npm start          # serve ./out
npm run og         # regenerate the share image and touch icon (after changing name/roles)
```

## Editing content

All content lives in `content/`. You never need to touch `src/` to add or change entries.

| What | Where | URL |
| --- | --- | --- |
| Name, bio, roles, socials, research interests | `content/profile.yaml` | home |
| News on the home page | `content/news.yaml` | home |
| Experience, education, awards, skills | `content/cv.yaml` | `/cv/` |
| Papers (academic) | `content/publications/*.md` | `/research/` |
| Projects | `content/projects/*.md` | `/projects/` |
| Articles and posts (non-academic) | `content/writing/*.md` | `/writing/` |
| Talks, events, hackathons | `content/talks/*.md` | `/talks/` |

To add something, copy the `_template.md` in that folder, rename it (the file name becomes the URL), and fill in the frontmatter. The templates document every field.

- **Featured on the home page**: `featured: true` (projects and publications).
- **Own page or not**: if the Markdown body is empty, the item is only listed; with a body it gets its own page.
- **Drafts**: `draft: true` shows in `npm run dev` only.
- **External articles** (Medium, LinkedIn...): set `externalUrl` in a writing entry and leave the body empty.
- **Files**: put PDFs in `public/docs/` and images in `public/img/`, then link them as `/docs/file.pdf` or `/img/file.png`. Everything in `public/` is public: never put documents with ID numbers there (use the gitignored `private/` folder).
- **Dates**: `"2026"`, `"2026-07"` or `"2026-07-15"`.
- Markdown supports GFM tables, code highlighting and math (`$x^2$`, `$$...$$`).
- Empty sections hide themselves from the navigation.

The build validates every file. A typo in a field fails `npm run build` with the file name and field.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `out/` to GitHub Pages. The custom domain comes from `CNAME`.

One-time setup: in the repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
