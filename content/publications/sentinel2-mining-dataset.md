---
title: A Sentinel-2 Image Dataset for Mining Detection Across Mining Proportion Ranges in the Brazilian Legal Amazon
authors: ["Leonardo Fajardo Grupioni", "Thomas Jean Georges Gallois", "Felipe Valencia de Almeida"]
venue: WCAMA @ CSBC 2026
venueFull: Workshop de Computação Aplicada à Gestão do Meio Ambiente e Recursos Naturais (WCAMA), CSBC 2026
year: 2026
date: "2026-07-19"
type: workshop
status: published
area: amazon
award:
  en: "Best Dataset Paper Award"
  pt: "Prêmio de Best Dataset Paper"
featured: true
tags: [remote sensing, dataset, Amazon, mining]
summary:
  en: "An open dataset of 2,600 Sentinel-2 images labeled by how much of each one is mining, in 10% intervals, instead of a yes/no label. It lets researchers measure where a detector starts to fail."
  pt: "Um dataset aberto de 2.600 imagens Sentinel-2 rotuladas pela proporção de mineração em cada uma, em faixas de 10%, em vez de um rótulo de sim ou não. Permite medir a partir de onde um detector começa a falhar."
links:
  - { label: { en: Paper, pt: Artigo }, url: "https://doi.org/10.5753/wcama.2026.22440" }
  - { label: Dataset (Zenodo), url: "https://doi.org/10.5281/zenodo.18983646" }
bibtex: |
  @inproceedings{grupioni2026sentinel2,
    title     = {A Sentinel-2 Image Dataset for Mining Detection Across Mining Proportion Ranges in the Brazilian Legal Amazon},
    author    = {Grupioni, Leonardo Fajardo and Gallois, Thomas Jean Georges and Almeida, Felipe Valencia de},
    booktitle = {Anais do XVII Workshop de Computação Aplicada à Gestão do Meio Ambiente e Recursos Naturais (WCAMA)},
    pages     = {348--351},
    year      = {2026},
    publisher = {SBC},
    doi       = {10.5753/wcama.2026.22440}
  }
---

## The gap

Most mining datasets treat detection as a binary task: an image either has mining or it doesn't. In practice, a new mining front begins as a tiny clearing or a faint sediment plume in a river. A model can score very well overall and still miss those early cases, and a binary dataset gives no way to see it.

## What we built

<figure>
  <img src="/img/research/dataset-proportion-ranges.webp" width="1600" height="588" alt="Eleven satellite patches, from untouched forest at 0% to a landscape almost entirely taken by mining at 90 to 100%" />
  <figcaption>One example patch for each mining proportion range in the dataset.</figcaption>
</figure>

- **2,600 image patches** from across the Brazilian Legal Amazon: 1,300 without mining and 1,300 with it.
- The mining half is **evenly spread over ten ranges**, from 0–10% to 90–100%, with 130 patches in each.
- Images are from **2024**, at 10 m per pixel and about 128 × 128 pixels, cloud-masked in Google Earth Engine and labeled with MapBiomas Collection 10.
- A domain expert **visually inspected** the final collection.
- A metadata file gives each patch's bounding box, proportion range and a suggested train/test split.

## What it is for

Because each range has the same number of images, you can report results per range instead of one overall number, and see how a model behaves as mining grows from a detail to the whole scene. We used it that way ourselves in the [adversarial analysis](/research/adversarial-attacks-mining-detection/), where detection turned out to be easiest to evade exactly where the mining area is smallest.

## Limitations and next steps

The images are RGB, and every negative example comes from preserved forest. That makes the "no mining" class easier than the real world, where farms, roads and bare soil are also present. Planned extensions include spectral indices (NDVI, NDWI), the short-wave infrared bands and Landsat imagery.
