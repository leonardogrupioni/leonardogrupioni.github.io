---
title:
  en: "Detecting Mining in the Amazon Using Computer Vision and Convolutional Neural Networks"
  pt: "Detecção de Garimpo na Amazônia com Visão Computacional e Redes Neurais Convolucionais"
authors: ["Leonardo Fajardo Grupioni", "Felipe Valencia de Almeida", "Thomas Jean Georges Gallois", "Edith Ranzini"]
venue: REIC-SBC 2026
venueFull: Revista Eletrônica de Iniciação Científica em Computação (REIC), SBC
year: 2026
date: "2026-05-15"
type: journal
status: published
area: amazon
featured: true
note:
  en: "Senior thesis, B.S. in Computer Science (PUC-SP), published in Portuguese"
  pt: "TCC, bacharelado em Ciência da Computação (PUC-SP)"
tags: [deep learning, computer vision, Amazon, mining]
summary:
  en: "How far can plain RGB satellite images go in detecting mining? On 111,584 Sentinel-2 images, a fine-tuned EfficientNet-B0 reached 85.92% accuracy and 0.937 AUC, about 13 points above classical models and a shallow CNN."
  pt: "Até onde dá para ir na detecção de garimpo só com imagens de satélite RGB? Em 111.584 imagens Sentinel-2, uma EfficientNet-B0 com ajuste fino atingiu 85,92% de acurácia e AUC de 0,937, cerca de 13 pontos acima de modelos clássicos e de uma CNN rasa."
links:
  - { label: { en: Paper, pt: Artigo }, url: "https://doi.org/10.5753/reic.2026.7570" }
  - { label: { en: Code, pt: Código }, url: "https://github.com/leonardogrupioni/TCC_CNN_Garimpo_Amazonia" }
  - { label: Dataset, url: "https://www.kaggle.com/datasets/leogrupioni/dataset-amazonia-garimpo-binario" }
bibtex: |
  @article{grupioni2026garimpo,
    title   = {Detecção de Garimpo na Amazônia com Visão Computacional e Redes Neurais Convolucionais},
    author  = {Grupioni, Leonardo Fajardo and Almeida, Felipe Valencia de and Gallois, Thomas Jean Georges and Ranzini, Edith},
    journal = {Revista Eletrônica de Iniciação Científica em Computação},
    volume  = {24},
    pages   = {290--301},
    year    = {2026},
    doi     = {10.5753/reic.2026.7570}
  }
---

## The question

Mining leaves visible scars in the forest: open pits, sediment plumes, exposed soil. They also look a lot like sandbanks, muddy rivers and ordinary deforestation. This work asks how much of that ambiguity a model can resolve using only the visible bands of freely available satellite images, and whether deep learning is really needed for it.

## Data

I built the dataset from scratch with Google Earth Engine:

- **Images**: cloud-masked Sentinel-2 median mosaics, cut into 128 × 128 pixel tiles. At 10 m per pixel, each one covers about 1.28 km on a side.
- **Labels**: mining polygons from MapBiomas and RAISG. A tile counts as mining when more than 5% of it overlaps a polygon.
- **Size**: 111,584 images, nearly balanced (55,541 with mining, 56,043 without), split into 71,412 for training, 17,854 for validation and 22,318 for testing.

Before training anything, I compared simple image statistics between the two classes. Texture separated them much better than color: the variance of the Laplacian, a measure of fine detail, differed by more than 120%.

## Method

I went from simple to complex, so that each step had to justify itself: logistic regression and random forest on four handcrafted features, a small CNN trained from scratch, and an EfficientNet-B0 pretrained on ImageNet. The last one was trained in two stages, first with the backbone frozen and then fine-tuned at a lower learning rate.

## Results

| Model | Accuracy | AUC |
| --- | --- | --- |
| Logistic regression | 0.65 | 0.73 |
| Random forest | 0.72 | 0.80 |
| Simple CNN | 0.73 | 0.81 |
| **EfficientNet-B0, fine-tuned** | **0.86** | **0.94** |

- The small CNN did no better than the random forest. Adding convolutions was not enough on its own.
- With its backbone frozen, EfficientNet-B0 also stalled near 73%. The gain came from **fine-tuning** it on Amazon imagery.
- Its errors were balanced: 1,612 false positives and 1,530 false negatives in 22,318 test images.

## Limitations and what came next

The model sees only RGB and gives a yes or no answer. It still confuses mining with sandbanks, muddy rivers, bare soil and recent deforestation. A binary label also hides something important: a tile with 6% mining and one with 90% count the same. That led to the [dataset organized by mining proportion](/research/sentinel2-mining-dataset/).
