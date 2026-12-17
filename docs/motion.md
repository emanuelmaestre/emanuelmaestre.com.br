# Motion

As seções mantêm a numeração do prompt mestre v2, então "seção 19" em qualquer arquivo continua apontando para o mesmo conteúdo. O mapa completo está no `CLAUDE.md`.

## 18. Motion

Motion é parte da identidade e segue a ordem de prioridade da seção 00: nunca pode custar clareza, acessibilidade ou performance.

Linguagem de movimento própria, documentada em tokens (durações, curvas, distâncias). Ponto de partida: microinterações entre 150 e 250 ms, transições entre 300 e 500 ms, nada em loop infinito na área de leitura.

Possibilidades a explorar: animações tipográficas, transições entre páginas, revelação progressiva, conexões de circuito e fluxos de dados em SVG animado, diagramas técnicos animados nos estudos de caso, interação com o cursor em dispositivos com mouse, experiências procedurais em canvas. Avalie CSS, Web Animations API, Motion, GSAP, SVG, Canvas e WebGL, e escolha só o que trouxer benefício real.

Regras:

- Sem scroll hijacking e sem bloquear a navegação.
- `prefers-reduced-motion` respeitado: transições curtas de opacidade no lugar de movimento, nada de parallax ou canvas animado.
- Canvas e WebGL carregam depois do conteúdo principal, pausam fora da tela e com a aba em segundo plano, têm versão estática em SVG e são desligados ou simplificados em aparelhos fracos (poucos núcleos, pouca memória ou economia de dados ativada).
- Animar preferencialmente `transform` e `opacity`.
- Orçamento de JavaScript na Home definido na etapa de arquitetura, com meta inicial de até 100 KB comprimidos.
- O celular tem uma versão própria do motion, pensada para toque e para telas pequenas.
