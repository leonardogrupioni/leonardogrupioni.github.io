---
title:
  en: An Explainable Data Science Pipeline for Attack Detection in IIoT/WSN Networks with Simulation, Cross-Topological Validation, and Complementary Evaluation
  pt: Um Pipeline Explicável de Ciência de Dados para Detecção de Ataques em Redes IIoT/WSN com Simulação, Validação Inter-Topológica e Avaliação Complementar
authors: ["Osvaldo Ló Nunes Sebastião", "Leonardo Fajardo Grupioni", "Mateus Padoca Calado", "José dos Santos Eduardo", "Felipe Valencia de Almeida", "Jorge Rady de Almeida Júnior"]
venue: BreSci @ SBBD 2026
venueFull: Brazilian e-Science Workshop (BreSci), SBBD 2026
year: 2026
date: "2026-09-08"
type: workshop
status: published
area: security
note:
  en: "Co-author, published in Portuguese"
  pt: "Coautor"
tags: [intrusion detection, explainability, IIoT]
summary:
  en: "Detecting attacks on industrial sensor networks, and checking whether the detector still works on a network layout it has never seen, with noisy data, and whether its decisions make sense to an operator."
  pt: "Detecção de ataques em redes de sensores industriais, verificando se o detector ainda funciona em uma topologia de rede que nunca viu e com dados ruidosos, e se suas decisões fazem sentido para um operador."
links:
  - { label: { en: Paper, pt: Artigo }, url: "https://doi.org/10.5753/bresci.2026.249405" }
bibtex: |
  @inproceedings{sebastiao2026pipeline,
    title     = {Um Pipeline Explicável de Ciência de Dados para Detecção de Ataques em Redes IIoT/WSN com Simulação, Validação Inter-Topológica e Avaliação Complementar},
    author    = {Sebastião, Osvaldo Ló Nunes and Grupioni, Leonardo Fajardo and Calado, Mateus Padoca and Eduardo, José dos Santos and Almeida, Felipe Valencia de and Almeida Júnior, Jorge Rady de},
    booktitle = {Proceedings of the XX Brazilian e-Science Workshop (BreSci)},
    pages     = {49--56},
    year      = {2026},
    publisher = {SBC},
    doi       = {10.5753/bresci.2026.249405}
  }
---

## The problem

Wireless sensor networks monitor factories and infrastructure, and an attacker who gets inside can drop, reroute or flood their traffic. Papers on detecting this often report near-perfect accuracy on a single random split of a single network. That says little about what happens when the network changes.

## Approach

We simulated the networks in OMNeT++/INET: **20,000 balanced samples** across five classes (normal traffic, flooding, blackhole, wormhole and backoff manipulation) and four grid sizes, from 36 to 100 nodes. Random forest, XGBoost and a Bayesian network then went through three tests:

1. a standard 80/20 split;
2. **leave one topology out**: train on three network sizes, test on the fourth;
3. **20% noise** added to the inputs.

## Results

| Model | 80/20 split | Unseen topology | 20% noise |
| --- | --- | --- | --- |
| Random forest | 1.0000 | **0.9999** | 0.9683 |
| XGBoost | 1.0000 | 0.9833 | **0.9822** |
| Bayesian network (5 bins) | 1.0000 | 0.9193 | 0.9337 |

All three are perfect on the usual split. Only the harder tests separate them: random forest generalized best to new topologies, and XGBoost held up best under noise.

SHAP values show that XGBoost relies mostly on **packet delivery ratio**, followed by routing rank changes and average delay. Those are signals a network operator would check too.

## Beyond simulation

We ran a separate evaluation on a public dataset, Trust-Aware IIoT, training new models on it rather than transferring the simulated ones. It was much harder. With a lowered decision threshold, XGBoost found 99.26% of the anomalies, at the cost of many false alarms (accuracy of 0.65). Telling the attack types apart remained weak. The gap between the two settings is one of the paper's main points: strong results in simulation are not enough to trust a detector.
