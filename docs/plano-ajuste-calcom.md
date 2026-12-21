# Plano de ajuste: referência cal.com

Pedido de 21/12/2026: trocar a fonte pela do cal.com e aproximar o site da linguagem visual dele.
Referência inspecionada em https://cal.com/pt-BR com estilos computados no navegador.

## O que o cal.com usa

| Item | cal.com | Site hoje (antes) |
|---|---|---|
| Fonte de títulos | Cal Sans (OFL), sem caixa alta | Anton, caixa alta, condensada |
| Fonte de texto | Cal Sans 500 | Geist |
| H1 | 80 px, espaçamento -0,8 px, entrelinha 1,08 | até 136 px, entrelinha 0,95 |
| H2 | 56 px, espaçamento -0,56 px, entrelinha 1,05 | até 48 px |
| Parágrafo de destaque | 20 px, 28 px de entrelinha, cinza #6A6E78 | 17 a 21 px, #5B6372 |
| Fundo | branco puro #FFFFFF | #F5F7FA |
| Texto | #242424 | #171A21 |
| Botão principal | fundo #242424, raio 12 px, 14 px, peso 500 | azul #4169E1, pílula |
| Estrutura | blocos com título curto, parágrafo, lista e cards com borda fina | parecida |

A marca do cal.com (logo, nomes, textos, ilustrações) não é copiada. Só a fonte, que tem licença livre, e princípios de layout.

## Auditoria do site atual frente à referência

1. Tipografia: Anton em caixa alta dá um tom de pôster. O cal.com usa títulos largos, em caixa normal e com espaçamento negativo. **Resolvido na etapa 1.**
2. Texto corrido: a Cal Sans do Google Fonts só tem peso 400 e foi feita para títulos. Para leitura longa, a Geist continua melhor (regra 1: clareza antes de efeito).
3. Cores: o fundo cinza claro e o azul do botão são do conceito B (Sinal), aprovado. O cal.com usa branco e grafite. Mudar isso altera o design system aprovado.
4. Botões e cards: o cal.com usa raio de 12 px e borda fina; o site usa pílula. Ajuste pequeno, sem perder o azul.
5. Ritmo vertical: o cal.com tem mais respiro entre seções (cerca de 120 px no desktop).
6. Movimento: o cal.com quase não anima. O site tem a onda do sinal, que é identidade; fica.

## Etapas

| Etapa | O que muda | Situação |
|---|---|---|
| 1. Fonte | Anton sai, Cal Sans entra nos títulos, sem caixa alta, com espaçamento negativo e tamanhos recalibrados | Feita em 21/12/2026 |
| 2. Botões e cards | Raio de 12 px, botões com peso 500 e 14 a 15 px, cards com borda de 1 px e sombra leve | Feita em 21/12/2026 |
| 3. Cores | Fundo branco no tema claro, texto grafite #242424; azul fica só em links e botão principal | Feita em 21/12/2026 |
| 4. Espaçamento | Mais respiro entre seções e largura máxima de texto de 60 caracteres | Feita em 21/12/2026 |
| 5. Auditoria final | Lighthouse, contraste AA nos dois temas, teste de responsividade da seção 19, PDFs | Feita em 21/12/2026 |

## Implantação

Cada etapa: alterar tokens e `base.css`, rodar `astro build` e os testes, conferir em 375, 768 e 1440 px nos temas claro e escuro, registrar em `docs/decisoes.md` e fazer um commit por etapa na `main`. Publicação só com aprovação do Emanuel.
