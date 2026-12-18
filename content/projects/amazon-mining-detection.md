---
title:
  en: "Mining detection in the Amazon"
  pt: "Detecção de mineração na Amazônia"
summary:
  en: "Deep learning on Sentinel-2 imagery to detect mining in the Brazilian Legal Amazon, from dataset to model to robustness analysis."
  pt: "Deep learning em imagens Sentinel-2 para detectar mineração na Amazônia Legal, do dataset ao modelo e à análise de robustez."
date: "2024"
endDate: present
context: PUC-SP → POLI-USP
role:
  en: "Researcher"
  pt: "Pesquisador"
highlight:
  en: "Best Dataset Paper Award"
  pt: "Prêmio de Best Dataset Paper"
stack: [PyTorch, Google Earth Engine, Sentinel-2, MapBiomas]
tags: [deep learning, remote sensing, Amazon]
featured: true
links:
  - { label: { en: Dataset paper, pt: Artigo do dataset }, url: /research/sentinel2-mining-dataset/ }
  - { label: { en: Adversarial analysis, pt: Análise adversarial }, url: /research/adversarial-attacks-mining-detection/ }
---

A research line that started with my undergraduate thesis at PUC-SP and continues in my M.Sc. at POLI-USP.

## Pieces so far

- **Thesis**: mining detection with computer vision and deep learning, published in REIC-SBC 2026.
- **Dataset**: 2,600 Sentinel-2 patches across the Legal Amazon, labeled by mining proportion in 10% bins instead of a binary label. Best Dataset Paper Award at WCAMA (CSBC 2026).
- **Model and diagnostics**: a CNN reaching F1 = 0.9247 / AUC = 0.9930, then probed with adversarial attacks to show it relies on high-frequency texture (WCIA, SBSeg 2026).

## Next

The M.Sc. compares deep learning and classical machine learning for detecting environmental impacts in the Amazon from satellite imagery.
