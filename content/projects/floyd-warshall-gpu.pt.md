Projeto de iniciação científica sobre a implementação paralela do algoritmo de Floyd-Warshall em GPUs NVIDIA.

## O problema

O Floyd-Warshall encontra o menor caminho entre **todos os pares de nós** de um grafo. É curto e elegante, mas seu custo cresce com o cubo do número de nós, $O(n^3)$: dobrar o grafo significa cerca de oito vezes mais trabalho. Isso faz dele um bom candidato à computação paralela.

## Por que não é trivial paralelizar

O algoritmo atualiza uma matriz de distâncias em $n$ rodadas, testando em cada uma se passar pelo nó $k$ encurta o caminho de $i$ até $j$:

$$
d_{ij} = \min(d_{ij},\; d_{ik} + d_{kj})
$$

Dentro de uma rodada, todos os pares podem ser atualizados ao mesmo tempo, o que combina com as milhares de threads de uma GPU. Já as rodadas dependem umas das outras e precisam ser executadas em ordem.

## O que estudamos

- **Três abordagens**: sequencial, multicore em CPU e GPU, com implementações em C e CUDA.
- **Dois tipos de grafo**: esparsos, com poucas conexões, e densos, com muitas.
- **Desempenho e escalabilidade**: como cada abordagem se comporta à medida que o grafo cresce.

O trabalho combina modelagem computacional, implementação e avaliação de desempenho, na interseção entre teoria dos grafos e computação de alto desempenho.
