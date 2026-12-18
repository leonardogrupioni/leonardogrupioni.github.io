---
title: Adversarial Attacks as a Diagnostic Tool for a Mining Detection Network in the Brazilian Legal Amazon
venue: WCIA @ SBSeg 2026
venueFull: Workshop on AI Cybersecurity, Brazilian Symposium on Cybersecurity (SBSeg 2026)
year: 2026
type: workshop
status: published
featured: true
tags: [adversarial ML, robustness, remote sensing, Amazon]
summary:
  en: "Adversarial and noise perturbations reveal that a strong mining detector relies on high-frequency texture and is asymmetrically fragile."
  pt: "Perturbações adversariais e de ruído revelam que um detector de mineração de alto desempenho depende de textura de alta frequência e é frágil de forma assimétrica."
---

- Trained a CNN for Amazon mining detection reaching **F1 = 0.9247** and **AUC = 0.9930**.
- Showed the model relies on high-frequency texture: random noise misclassified up to 45% of forest as mining, versus only 0.5% with low-pass noise at the same budget.
- Found asymmetric fragility: a single FGSM step ($\epsilon = 4/255$) flipped every forest patch to "mining" while evading just 5% of real mining cases.
