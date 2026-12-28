## A lacuna

A maioria dos datasets de mineração trata a detecção como uma tarefa binária: ou a imagem tem mineração, ou não tem. Na prática, uma frente nova começa como uma clareira minúscula ou uma pluma de sedimentos quase imperceptível no rio. Um modelo pode ir muito bem na média e ainda perder esses casos iniciais, e um dataset binário não revela isso.

## O que construímos

<figure>
  <img src="/img/research/dataset-proportion-ranges.webp" width="1600" height="588" alt="Onze recortes de satélite, da floresta intacta em 0% a uma paisagem quase toda tomada pela mineração em 90 a 100%" />
  <figcaption>Um recorte de exemplo para cada faixa de proporção de mineração do dataset.</figcaption>
</figure>

- **2.600 recortes** de toda a Amazônia Legal: 1.300 sem mineração e 1.300 com.
- A metade com mineração é **distribuída igualmente em dez faixas**, de 0–10% a 90–100%, com 130 recortes em cada.
- As imagens são de **2024**, a 10 m por pixel e com cerca de 128 × 128 pixels, com máscara de nuvens no Google Earth Engine e rótulos do MapBiomas Coleção 10.
- Um especialista no tema **inspecionou visualmente** a coleção final.
- Um arquivo de metadados traz as coordenadas de cada recorte, a faixa de proporção e uma divisão sugerida de treino e teste.

## Para que serve

Como cada faixa tem o mesmo número de imagens, dá para apresentar resultados por faixa em vez de um único número geral e observar como o modelo se comporta à medida que a mineração passa de um detalhe à cena inteira. Foi assim que nós mesmos o usamos na [análise adversarial](/research/adversarial-attacks-mining-detection/), que mostrou que a detecção é mais fácil de burlar justamente onde a área minerada é menor.

## Limitações e próximos passos

As imagens são RGB, e todos os exemplos negativos vêm de floresta preservada. Isso torna a classe "sem mineração" mais fácil do que o mundo real, onde também há lavouras, estradas e solo exposto. As extensões previstas incluem índices espectrais (NDVI, NDWI), as bandas do infravermelho de ondas curtas e imagens Landsat.
