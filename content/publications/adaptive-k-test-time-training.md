---
title: "Adaptive-k for Test-Time Training"
venue: Manuscript
year: 2026
type: manuscript
status: in-preparation
note: Targeting ICML 2027
featured: true
tags: [test-time training, deep learning]
summary: Instead of a fixed neighborhood size for test-time training, each test point gets its own k, set by the model's own confidence.
---

- Proposed **Adaptive-k**: each test point gets its own neighborhood size $k$, set by the model's own confidence.
- Matched the accuracy of a carefully tuned fixed-$k$ baseline while using 93% fewer neighbors and skipping adaptation entirely on 83% of test points.
- Validated across 12 model sizes and 5 seeds on the MNIST test-time-training benchmark from Hubert et al.
