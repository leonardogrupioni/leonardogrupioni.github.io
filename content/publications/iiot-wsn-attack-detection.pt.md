## O problema

Redes de sensores sem fio monitoram fábricas e infraestrutura, e um invasor que entra nelas pode descartar, desviar ou inundar o tráfego. Artigos sobre a detecção desses ataques costumam relatar acurácia quase perfeita em uma única divisão aleatória de uma única rede. Isso revela pouco sobre o que acontece quando a rede muda.

## Abordagem

Simulamos as redes no OMNeT++/INET: **20.000 amostras balanceadas** em cinco classes (tráfego normal, flooding, blackhole, wormhole e manipulação de backoff) e quatro tamanhos de grade, de 36 a 100 nós. Random forest, XGBoost e uma rede bayesiana passaram então por três testes:

1. uma divisão padrão 80/20;
2. **deixar uma topologia de fora**: treinar em três tamanhos de rede e testar no quarto;
3. **20% de ruído** adicionado às entradas.

## Resultados

| Modelo | Divisão 80/20 | Topologia inédita | 20% de ruído |
| --- | --- | --- | --- |
| Random forest | 1,0000 | **0,9999** | 0,9683 |
| XGBoost | 1,0000 | 0,9833 | **0,9822** |
| Rede bayesiana (5 faixas) | 1,0000 | 0,9193 | 0,9337 |

Os três acertam tudo na divisão usual. Só os testes mais difíceis os separam: o random forest generalizou melhor para novas topologias, e o XGBoost resistiu melhor ao ruído.

Os valores SHAP mostram que o XGBoost se apoia principalmente na **taxa de entrega de pacotes**, seguida por mudanças de rank no roteamento e atraso médio. São sinais que um operador de rede também verificaria.

## Além da simulação

Fizemos uma avaliação separada em um dataset público, o Trust-Aware IIoT, treinando novos modelos nele em vez de transferir os simulados. Foi bem mais difícil. Com um limiar de decisão mais baixo, o XGBoost encontrou 99,26% das anomalias, ao custo de muitos alarmes falsos (acurácia de 0,65). Já a distinção entre os tipos de ataque continuou fraca. A diferença entre os dois cenários é um dos pontos principais do artigo: bons resultados em simulação não bastam para confiar em um detector.
