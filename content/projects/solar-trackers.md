---
title:
  en: "Autonomous solar tracker"
  pt: "Rastreador solar autônomo"
summary:
  en: "A solar panel that turns to follow the sun, controlled by an ESP32. Best undergraduate research project at PUC-SP in 2024."
  pt: "Um painel solar que gira para acompanhar o sol, controlado por um ESP32. Melhor projeto de iniciação científica da PUC-SP em 2024."
date: "2023-08"
endDate: "2024-08"
context: PUC-SP
role:
  en: "Undergraduate researcher (PIBIC-CEPE)"
  pt: "Pesquisador de iniciação científica (PIBIC-CEPE)"
highlight:
  en: "Best Research Project, 33rd PUC-SP Research Congress"
  pt: "Melhor projeto, 33º Congresso de Iniciação Científica da PUC-SP"
stack: [ESP32, C++, IoT, SketchUp]
tags: [hardware, IoT, energy]
featured: true
links:
  - { label: { en: "Code, models and report", pt: "Código, modelos e relatório" }, url: "https://github.com/leonardogrupioni/IoT_Solar_Tracker_Scientific_Project" }
---

A fixed solar panel faces the sun directly for only a small part of the day. A tracker turns the panel to follow it, but the motors spend energy too. In this one-year project, advised by Prof. Marco Antônio Assis de Melo, I studied how to do that with cheap, widely available parts.

<figure>
  <img src="/img/projects/solar-tracker-prototype.webp" width="505" height="539" alt="Small solar panel mounted on a motorized base made of Lego bricks, with exposed wires" />
  <figcaption>The small-scale prototype, with a Lego base, used to test both algorithms.</figcaption>
</figure>

## Two ways to follow the sun

- **Reacting to light**: two light sensors (LDRs) tell the controller which side is brighter, and the panel turns toward it. It adapts to real conditions but moves constantly.
- **Following a schedule**: the panel moves to preset positions along the sun's expected path. It moves less, so the motors use less energy.

I wrote the firmware for both and tested them on the small prototype.

## The off-grid system

<figure>
  <img src="/img/projects/solar-tracker-off-grid.webp" width="624" height="620" alt="Large solar panel on a lab cart, with a charge controller and a battery on the shelf below" />
  <figcaption>The 155 W off-grid system, mounted on a lab cart for testing.</figcaption>
</figure>

In parallel, I assembled a full-size off-grid system. The donated panel should have delivered up to 5 A and never passed 2 A in full sun, so I diagnosed it and replaced it with a 155 W panel and a new 12 V battery. The new set worked as expected.

## Outcome

The project won **best undergraduate research project** at the 33rd PUC-SP Research Congress, and I presented it at Campus Party Brasil. The mechanical structure for the full-size panel was left as future work, so the tracking was validated on the prototype and the energy gain at full scale has not been measured.
