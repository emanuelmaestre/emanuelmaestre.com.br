# Motion

As seções mantêm a numeração do prompt mestre v2, então "seção 19" em qualquer arquivo continua apontando para o mesmo conteúdo. O mapa completo está no `CLAUDE.md`.

## 18. Motion

Motion é parte da identidade e segue a ordem de prioridade da seção 00: nunca pode custar clareza, acessibilidade ou performance.

Linguagem de movimento própria, documentada em tokens (durações, curvas, distâncias). Ponto de partida: microinterações entre 150 e 250 ms, transições entre 300 e 500 ms, nada em loop infinito na área de leitura.

Possibilidades a explorar: animações tipográficas, transições entre páginas, revelação progressiva, conexões de circuito e fluxos de dados em SVG animado, interação com o cursor em dispositivos com mouse, experiências procedurais em canvas. Avalie CSS, Web Animations API, Motion, GSAP, SVG, Canvas e WebGL, e escolha só o que trouxer benefício real.

Regras:

- Sem scroll hijacking e sem bloquear a navegação.
- `prefers-reduced-motion` respeitado: transições curtas de opacidade no lugar de movimento, nada de parallax ou canvas animado.
- Canvas e WebGL carregam depois do conteúdo principal, pausam fora da tela e com a aba em segundo plano, têm versão estática em SVG e são desligados ou simplificados em aparelhos fracos (poucos núcleos, pouca memória ou economia de dados ativada).
- Animar preferencialmente `transform` e `opacity`.
- Orçamento de JavaScript na Home definido na etapa de arquitetura, com meta inicial de até 100 KB comprimidos.
- O celular tem uma versão própria do motion, pensada para toque e para telas pequenas.

## Etapa 04: motion do conceito Sinal

O movimento repete a ideia do slogan: o ruído vira sinal. Ele aparece uma vez por página ou como resposta a uma ação. Demonstração em `prototipos/design-system/`, seção Movimento.

| Token | Valor | Uso |
|---|---|---|
| `--dur-micro` | 150 ms | Hover, foco, troca de cor |
| `--dur-curta` | 250 ms | Menu, avisos de status, transição entre páginas |
| `--dur-media` | 450 ms | Cada trecho do caminho do sinal |
| `--dur-onda` | 1.000 ms, após 200 ms | Onda da Home; o total de 1,2 s respeita o limite da seção 06 |
| `--curva-padrao` | cubic-bezier(0.4, 0, 0.2, 1) | Interface em geral |
| `--curva-saida` | cubic-bezier(0.2, 0.7, 0.2, 1) | O que entra na tela |
| `--curva-sinal` | cubic-bezier(0.45, 0, 0.55, 1) | Filtro da onda |
| `--desloc-curto` | 8 px | Avisos que entram de baixo |

Movimentos:

- Onda (Home): em canvas, começa quando entra na tela. Um filtro atravessa o ruído da esquerda para a direita e deixa o sinal limpo, que termina num ponto ciano. Depois disso o laço de animação para. Com mouse, o cursor gera ruído local que some em menos de um segundo; no celular não há interação. Com movimento reduzido, economia de dados ou aparelho com até 2 núcleos, a onda já aparece limpa.
- Respostas a ações: avisos (como "E-mail copiado.") entram com opacidade e 8 px de deslocamento em 250 ms. Botões mudam de cor em 150 ms e descem 1 px ao serem pressionados.
- Com movimento reduzido, todas as transições caem para 150 ms, sem deslocamento e sem animações em laço.
