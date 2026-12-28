---
title:
  en: "Floyd-Warshall on GPUs"
  pt: "Floyd-Warshall em GPUs"
summary:
  en: "Finding the shortest path between every pair of nodes in a graph, implemented in C/CUDA and compared with sequential and multicore versions."
  pt: "Cálculo do menor caminho entre todos os pares de nós de um grafo, implementado em C/CUDA e comparado a versões sequenciais e multicore."
date: "2024-08"
endDate: "2025-08"
context: PUC-SP
role:
  en: "Undergraduate researcher, co-author"
  pt: "Pesquisador de iniciação científica, coautor"
stack: [C, CUDA, NVIDIA GPUs]
tags: [HPC, algorithms]
---

An undergraduate research project on implementing the Floyd-Warshall algorithm in parallel on NVIDIA GPUs.

## The problem

Floyd-Warshall finds the shortest path between **every pair of nodes** in a graph. It is short and elegant, but its cost grows with the cube of the number of nodes, $O(n^3)$: doubling the graph means about eight times more work. That makes it a good candidate for parallel computing.

## Why it is not trivial to parallelize

The algorithm updates a distance matrix in $n$ rounds, testing in each one whether going through node $k$ shortens the path from $i$ to $j$:

$$
d_{ij} = \min(d_{ij},\; d_{ik} + d_{kj})
$$

Within a round, all pairs can be updated at the same time, which suits the thousands of threads of a GPU. The rounds themselves depend on each other and have to run in order.

## What we studied

- **Three approaches**: sequential, multicore CPU and GPU, with implementations in C and CUDA.
- **Two kinds of graph**: sparse, with few connections, and dense, with many.
- **Performance and scalability**: how each approach behaves as the graph grows.

The work combines computational modeling, implementation and performance evaluation, at the intersection of graph theory and high-performance computing.
