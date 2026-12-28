## Por que atacar o nosso próprio modelo

Classificadores de imagens de satélite começam a alimentar a fiscalização ambiental, o que faz deles um alvo. Mas ataques adversariais também têm outra utilidade: mostram em que o modelo realmente se apoia. Treinamos uma CNN no nosso [dataset Sentinel-2](/research/sentinel2-mining-dataset/) e usamos os ataques como diagnóstico.

Em imagens sem perturbação, ela parece excelente: **F1 de 0,9247, AUC de 0,9930** e nenhum alarme falso em 200 recortes de floresta. Dos 28 recortes de mineração que ela perdeu, 17 estavam nas duas faixas de menor proporção.

## O teste que revelou o atalho

Adicionamos dois tipos de ruído com a mesma intensidade e o mesmo deslocamento médio, diferentes apenas na frequência espacial:

- **Ruído aleatório**, rico em detalhes finos, fez o modelo classificar como mineração até **45%** dos recortes de floresta.
- **Ruído passa-baixa**, suave e sem detalhes finos, fez o mesmo com apenas **0,5%**.

Como só o detalhe fino mudou, tudo indica que o modelo decide pela textura de alta frequência, e não pela forma da área minerada.

## Resultados sob ataque

| Perturbação | Floresta classificada como mineração | Mineração não detectada, área abaixo de 20% | 20–50% | acima de 50% |
| --- | --- | --- | --- | --- |
| Ruído aleatório, 4/255 | 0,45 | 0,00 | 0,00 | 0,00 |
| Ruído passa-baixa, 4/255 | 0,01 | 0,00 | 0,00 | 0,00 |
| FGSM, 4/255 | 1,00 | 0,04 | 0,04 | 0,06 |
| PGD-20, 1/255 | 0,94 | 0,70 | 0,58 | 0,36 |

<figure>
  <img src="/img/research/adversarial-budget.webp" width="1089" height="409" alt="Dois gráficos de linhas. Floresta classificada como mineração sobe rápido com FGSM e PGD e mais tarde com ruído aleatório. Mineração classificada como floresta sobe apenas com PGD." />
  <figcaption>Fração de recortes cuja classificação muda, em cada direção, conforme a perturbação aumenta (floresta para mineração à esquerda, mineração para floresta à direita).</figcaption>
</figure>

- **A fragilidade é assimétrica.** Um único passo de FGSM transformou toda a floresta em "mineração", mas escondeu só 5% da mineração real. Esconder a mineração exige um ataque iterativo, mais forte (PGD).
- **Áreas pequenas são as mais fáceis de esconder.** Com PGD a 1/255, o ataque escondeu 70% dos casos quando a mineração cobria menos de 20% do recorte e 36% quando cobria mais da metade.

<figure>
  <img src="/img/research/adversarial-patches.webp" width="989" height="670" alt="Cinco recortes de satélite sem ataque, sob FGSM e sob PGD, cada um com a probabilidade prevista de mineração" />
  <figcaption>Os mesmos recortes sem ataque, sob FGSM e sob PGD. <em>p</em> é a probabilidade prevista de mineração; em vermelho, as previsões erradas.</figcaption>
</figure>

## O que isso significa

Na prática, o ataque mais barato não é esconder uma área de mineração, e sim inundar o sistema com alarmes falsos até que os analistas deixem de confiar nele.

A causa está nos dados. Todos os exemplos negativos são floresta preservada, então a textura sozinha separa as classes e a rede nunca precisou aprender como é uma área de mineração. O próximo passo, portanto, não é uma defesa para este modelo, e sim um dataset mais difícil, com solo exposto, água rasa, lavouras, estradas e cicatrizes de queimada entre os negativos. Fazer treinamento adversarial antes disso tenderia apenas a reforçar o atalho.
