Um painel solar fixo fica de frente para o sol só em uma pequena parte do dia. Um rastreador gira o painel para acompanhá-lo, mas os motores também gastam energia. Neste projeto de um ano, orientado pelo Prof. Marco Antônio Assis de Melo, estudei como fazer isso com peças baratas e fáceis de encontrar.

<figure>
  <img src="/img/projects/solar-tracker-prototype.webp" width="505" height="539" alt="Pequeno painel solar sobre uma base motorizada feita de Lego, com fios aparentes" />
  <figcaption>O protótipo em escala reduzida, com base de Lego, usado para testar os dois algoritmos.</figcaption>
</figure>

## Duas formas de seguir o sol

- **Reagir à luz**: dois sensores de luz (LDRs) indicam ao controlador qual lado está mais claro, e o painel gira para ele. Adapta-se às condições reais, mas se move o tempo todo.
- **Seguir uma programação de horários**: o painel vai para posições predefinidas ao longo da trajetória esperada do sol. Como se move menos, os motores gastam menos energia.

Escrevi o firmware das duas versões e testei ambas no protótipo em escala reduzida.

## O sistema off-grid

<figure>
  <img src="/img/projects/solar-tracker-off-grid.webp" width="624" height="620" alt="Painel solar grande sobre um carrinho de laboratório, com controlador de carga e bateria na prateleira de baixo" />
  <figcaption>O sistema off-grid de 155 W, montado em um carrinho de laboratório para os testes.</figcaption>
</figure>

Em paralelo, montei um sistema off-grid em tamanho real. O painel recebido por doação deveria entregar até 5 A e não passava de 2 A sob sol pleno, então diagnostiquei o problema e o substituí por um painel de 155 W e uma bateria nova de 12 V. O novo conjunto funcionou como esperado.

## Resultado

O projeto ganhou o prêmio de **melhor projeto de iniciação científica** no 33º Congresso de Iniciação Científica da PUC-SP, e eu o apresentei na Campus Party Brasil. A estrutura mecânica para o painel em tamanho real ficou como trabalho futuro. Por isso, o rastreamento foi validado no protótipo e o ganho de energia em escala real não foi medido.
