---
# Copy this file to `my-paper-slug.md`. The file name becomes the URL: /research/my-paper-slug/
# Files starting with "_" are ignored.
# Text fields can be a plain string (same in both languages) or translated: { en: "...", pt: "..." }.
# The Portuguese body goes in `my-paper-slug.pt.md` next to this file. Paper titles usually stay as published.
title: Paper title
authors: ["Leonardo F. Grupioni", "Co-author Name"]  # your name is highlighted automatically
venue: CONF 2027                     # short label shown in lists
venueFull: Full name of the conference or journal
year: 2027
date: "2027-06"                      # optional, for ordering within a year
type: conference                     # conference | workshop | journal | thesis | preprint | manuscript
area: amazon                         # amazon | security (section of the research page)
status: published                    # published | accepted | under-review | in-preparation
award: Best Paper Award              # optional
note: { en: Co-author, pt: Coautor }  # optional small note
featured: true                       # show on the home page
tags: [deep learning]
summary:
  en: One or two sentences shown in the list.
  pt: Uma ou duas frases mostradas na lista.
links:
  - { label: PDF, url: /docs/papers/my-paper.pdf }  # put PDFs in public/docs/papers/
  - { label: Code, url: "https://github.com/..." }
  - { label: DOI, url: "https://doi.org/..." }
bibtex: |
  @inproceedings{grupioni2027paper,
    title={Paper title},
    author={Grupioni, Leonardo F.},
    year={2027}
  }
draft: true
---

Optional body (abstract, figures, notes). If there is a body, the paper gets its own page.
Math works: $f(x) = \sum_i w_i x_i$.
