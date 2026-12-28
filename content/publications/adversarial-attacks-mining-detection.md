---
title: Adversarial Attacks as a Diagnostic Tool for a Mining Detection Network in the Brazilian Legal Amazon
authors: ["Leonardo Fajardo Grupioni", "Gabriel Stephano Santos", "Paulo Sérgio Cugnasca", "Felipe Valencia de Almeida"]
venue: WCIA @ SBSeg 2026
venueFull: Workshop on AI Cybersecurity, Brazilian Symposium on Cybersecurity (SBSeg 2026)
year: 2026
date: "2026-09-01"
type: workshop
status: published
area: amazon
featured: true
tags: [adversarial ML, robustness, remote sensing, Amazon]
summary:
  en: "A mining detector with 0.993 AUC looks ready to use. Attacking it showed that it had learned a shortcut based on fine texture, and that it is far easier to trigger false alarms than to hide real mining."
  pt: "Um detector de mineração com AUC de 0,993 parece pronto para uso. Atacá-lo mostrou que ele aprendeu um atalho baseado em textura fina, e que é muito mais fácil provocar alarmes falsos do que esconder uma área de mineração real."
links:
  - { label: { en: Paper, pt: Artigo }, url: "https://doi.org/10.5753/sbseg_estendido.2026.33861" }
  - { label: { en: Code, pt: Código }, url: "https://github.com/leonardogrupioni/adversarial-attacks-cnn-mining-amazon" }
  - { label: Dataset (Zenodo), url: "https://doi.org/10.5281/zenodo.18983646" }
bibtex: |
  @inproceedings{grupioni2026adversarial,
    title     = {Adversarial Attacks as a Diagnostic Tool for a Mining Detection Network in the Brazilian Legal Amazon},
    author    = {Grupioni, Leonardo Fajardo and Santos, Gabriel Stephano and Cugnasca, Paulo Sérgio and Almeida, Felipe Valencia de},
    booktitle = {Anais Estendidos do XXVI Simpósio Brasileiro de Cibersegurança (SBSeg)},
    pages     = {991--994},
    year      = {2026},
    publisher = {SBC},
    doi       = {10.5753/sbseg_estendido.2026.33861}
  }
---

## Why attack our own model

Satellite classifiers are starting to feed environmental enforcement, which makes them worth attacking. Adversarial attacks also have a second use: they show what a model actually relies on. We trained a CNN on our [Sentinel-2 dataset](/research/sentinel2-mining-dataset/) and used the attacks as a diagnostic.

On clean images it looks excellent: **F1 of 0.9247, AUC of 0.9930** and no false alarms among 200 forest patches. Of the 28 mining patches it missed, 17 were in the two lowest proportion ranges.

## The test that exposed the shortcut

We added two kinds of noise with the same strength and the same average shift, differing only in spatial frequency:

- **Random noise**, rich in fine detail, made the model call up to **45%** of forest patches mining.
- **Low-pass noise**, smooth and without fine detail, did so for **0.5%**.

Since fine detail is the only thing that changed, the model must be deciding on high-frequency texture rather than on the shape of a mining scar.

## Results under attack

| Perturbation | Forest seen as mining | Mining hidden, area below 20% | 20–50% | above 50% |
| --- | --- | --- | --- | --- |
| Random noise, 4/255 | 0.45 | 0.00 | 0.00 | 0.00 |
| Low-pass noise, 4/255 | 0.01 | 0.00 | 0.00 | 0.00 |
| FGSM, 4/255 | 1.00 | 0.04 | 0.04 | 0.06 |
| PGD-20, 1/255 | 0.94 | 0.70 | 0.58 | 0.36 |

<figure>
  <img src="/img/research/adversarial-budget.webp" width="1089" height="409" alt="Two line charts. Forest classified as mining rises quickly for FGSM and PGD and later for random noise. Mining classified as forest rises only for PGD." />
  <figcaption>Fraction of patches flipped in each direction as the perturbation grows.</figcaption>
</figure>

- **The weakness is asymmetric.** One FGSM step turned every forest patch into "mining" but hid only 5% of real mining. Hiding mining takes a stronger, iterative attack (PGD).
- **Small mining areas are the easiest to hide.** Under PGD at 1/255, evasion was 70% when mining covered less than 20% of the patch and 36% when it covered more than half.

<figure>
  <img src="/img/research/adversarial-patches.webp" width="989" height="670" alt="Five satellite patches shown without attack, under FGSM and under PGD, each with the predicted probability of mining" />
  <figcaption>The same patches without attack, under FGSM and under PGD. <em>p</em> is the predicted probability of mining; red marks a wrong prediction.</figcaption>
</figure>

## What it means

In practice, the cheap attack is not hiding a mining site. It is flooding the system with false alarms until the analysts stop trusting it.

The root cause is in the data. Every negative example is preserved forest, so texture alone separates the classes and the network never had to learn what mining looks like. The next step is therefore not a defense for this model but a harder dataset, with bare soil, shallow water, farmland, roads and burn scars among the negatives. Adversarial training before that would mostly reinforce the shortcut.
