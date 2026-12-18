---
# Copy this file to `my-post.md`. The file name becomes the URL: /writing/my-post/
# Files starting with "_" are ignored. `draft: true` posts only show in `npm run dev`.
# A post written in one language shows on both sites; set `lang` to that language.
# To translate it, put the other version in `my-post.pt.md` (its frontmatter can override title/summary).
title: Post title
date: "2027-01-10"
summary: One or two sentences shown in the list.
tags: [deep learning]
lang: en                     # optional, e.g. "pt" for posts in Portuguese
# For something published elsewhere (Medium, LinkedIn, a magazine), set externalUrl and leave the body empty:
# externalUrl: https://medium.com/@you/post
# publisher: Medium
draft: true
---

Write in Markdown. Headings, lists, tables, images, code and math all work.

## A section

Inline math $E = mc^2$ and display math:

$$
\mathcal{L}(\theta) = -\sum_{i} y_i \log \hat{y}_i
$$

```python
import torch
model = torch.nn.Linear(10, 1)
```

![Alt text](/img/writing/figure.png)
