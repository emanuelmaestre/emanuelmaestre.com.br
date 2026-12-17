# Design system

As seções mantêm a numeração do prompt mestre v2, então "seção 19" em qualquer arquivo continua apontando para o mesmo conteúdo. O mapa completo está no `CLAUDE.md`.

## 15. Direção criativa

Identidade visual autoral que transmita tecnologia, precisão, engenharia, organização e sofisticação. Explore circuitos, microprocessadores, arquitetura computacional, código, redes neurais, fluxos de dados, diagramas técnicos, hardware e software conectados e sistemas lógicos, de forma abstrata e funcional, sem poluição visual.

Princípio: menos é mais na composição, mas não na criatividade, na engenharia ou na experiência. A criatividade vale para o site inteiro, inclusive estudos de caso, currículo, formulário e 404.

Proibições: templates convencionais, estética genérica de site feito por IA, excesso de cartões e caixas, código verde estilo Matrix, terminais decorativos, estética hacker clichê, neon em excesso, degradês sem função, glassmorphism em excesso, animação sem propósito, cursor personalizado que esconda o cursor do sistema e qualquer interface que prejudique a leitura.

Os três conceitos visuais são apresentados como protótipos navegáveis em HTML, cada um com a Home em desktop e em celular (360 px) e uma página interna (um estudo de caso), para Emanuel avaliar se a linguagem funciona além da primeira tela e no celular. Cada conceito traz uma demonstração do motion.

## 16. Cores

O azul royal é a cor da marca. Paleta inicial: azul royal #4169E1, azul profundo #233E9C, ciano #22D3EE, grafite #171A21, cinza prateado #A8B0BE, branco #FFFFFF, off-white #F5F7FA.

Contraste medido (WCAG; texto comum precisa de 4,5:1, texto grande e componentes precisam de 3:1):

| Cor | Sobre branco | Sobre off-white | Sobre grafite |
|---|---|---|---|
| Azul royal #4169E1 | 4,85 | 4,52 | 3,59 |
| Azul profundo #233E9C | 9,37 | 8,73 | 1,86 |
| Ciano #22D3EE | 1,81 | 1,68 | 9,63 |
| Cinza prateado #A8B0BE | 2,18 | 2,03 | 7,97 |

Consequências para o design system:

- No tema claro, o azul royal passa em texto comum, mas sobre o off-white fica no limite. Para links e textos pequenos, prefira o azul profundo.
- Texto branco sobre botão azul royal passa (4,85:1).
- No tema escuro, o azul royal só serve para texto grande, ícones e bordas. Para texto comum, crie uma variante mais clara do royal; #7A96F0, por exemplo, dá 6,18:1 sobre o grafite. Ajuste o tom no design system.
- O ciano e o cinza prateado nunca são usados como texto no tema claro. No tema escuro passam bem.

Tema claro e tema escuro desenhados separadamente, sem inversão automática, seguindo `prefers-color-scheme` e com opção de troca manual que fica salva. Tokens para cor, estados (hover, foco, ativo, desabilitado, erro, sucesso) e foco visível com contraste de pelo menos 3:1.

## 17. Tipografia

Referência exclusivamente tipográfica: https://dan-ross.dev/. Identifique as fontes e a licença. Se forem pagas ou com licença incompatível, escolha alternativas livres com características parecidas. O site de referência não serve de modelo para layout, cores, animações ou estrutura.

Requisitos:

- No máximo duas famílias mais uma monoespaçada para elementos técnicos.
- Cobertura completa dos acentos do português (ã, õ, ç, é, ê, á, à, í, ó, ô, ú), inclusive nos pesos usados nos títulos.
- Fontes hospedadas no próprio site, em woff2, com subconjunto de caracteres e, quando possível, fontes variáveis.
- Fonte de fallback com métricas ajustadas para o texto não pular quando a fonte carregar.
- Escala fluida com `clamp()`, corpo nunca menor que 16 px e linhas de leitura entre 60 e 75 caracteres.
- Animações tipográficas autorais no slogan e nos títulos, sem impedir a leitura nem a seleção do texto.
