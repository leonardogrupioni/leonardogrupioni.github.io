## A pergunta

O garimpo deixa cicatrizes visíveis na floresta: cavas abertas, plumas de sedimentos, solo exposto. Elas também se parecem muito com bancos de areia, rios barrentos e desmatamento comum. Este trabalho investiga quanto dessa ambiguidade um modelo consegue resolver usando apenas as bandas visíveis de imagens de satélite gratuitas, e se deep learning é mesmo necessário para isso.

## Dados

Construí o dataset do zero com o Google Earth Engine:

- **Imagens**: mosaicos medianos do Sentinel-2 com máscara de nuvens, divididos em recortes de 128 × 128 pixels. A 10 m por pixel, cada um cobre cerca de 1,28 km de lado.
- **Rótulos**: polígonos de garimpo do MapBiomas e da RAISG. Um recorte conta como garimpo quando mais de 5% dele se sobrepõe a um polígono.
- **Tamanho**: 111.584 imagens, quase balanceadas (55.541 com garimpo, 56.043 sem), divididas em 71.412 para treino, 17.854 para validação e 22.318 para teste.

Antes de treinar qualquer modelo, comparei estatísticas simples de imagem entre as duas classes. A textura separou as classes muito melhor do que a cor: a variância do Laplaciano, que mede detalhes finos, diferiu em mais de 120%.

## Método

Fui do simples ao complexo, para que cada aumento de complexidade precisasse se justificar: regressão logística e random forest sobre quatro atributos extraídos manualmente, uma CNN pequena treinada do zero e uma EfficientNet-B0 pré-treinada no ImageNet. Esta última foi treinada em duas etapas, primeiro com o backbone congelado e depois com ajuste fino a uma taxa de aprendizado menor.

## Resultados

| Modelo | Acurácia | AUC |
| --- | --- | --- |
| Regressão logística | 0,65 | 0,73 |
| Random forest | 0,72 | 0,80 |
| CNN simples | 0,73 | 0,81 |
| **EfficientNet-B0 com ajuste fino** | **0,86** | **0,94** |

- A CNN pequena não foi melhor que o random forest. Acrescentar convoluções, por si só, não bastou.
- Com o backbone congelado, a EfficientNet-B0 também estagnou perto de 73%. O ganho veio do **ajuste fino** em imagens da Amazônia.
- Os erros ficaram equilibrados: 1.612 falsos positivos e 1.530 falsos negativos em 22.318 imagens de teste.

## Limitações e o que veio depois

O modelo enxerga apenas RGB e responde apenas sim ou não. Ele ainda confunde garimpo com bancos de areia, rios barrentos, solo exposto e desmatamento recente. O rótulo binário também esconde algo importante: um recorte com 6% de garimpo e outro com 90% recebem o mesmo rótulo. Foi isso que levou ao [dataset organizado por proporção de mineração](/research/sentinel2-mining-dataset/).
