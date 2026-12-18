# Design system

As seções mantêm a numeração do prompt mestre v2, então "seção 19" em qualquer arquivo continua apontando para o mesmo conteúdo. O mapa completo está no `CLAUDE.md`.

## 15. Direção criativa

Identidade visual autoral que transmita tecnologia, precisão, engenharia, organização e sofisticação. Explore circuitos, microprocessadores, arquitetura computacional, código, redes neurais, fluxos de dados, diagramas técnicos, hardware e software conectados e sistemas lógicos, de forma abstrata e funcional, sem poluição visual.

Princípio: menos é mais na composição, mas não na criatividade, na engenharia ou na experiência. A criatividade vale para o site inteiro, inclusive projetos, currículo, contato e 404.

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

Pesquisa de 17/12/2026: dan-ross.dev usa três fontes do Google Fonts, todas com licença livre (SIL Open Font License): Anton nos títulos (condensada, pesada, em caixa alta), Big Shoulders Display 900 no destaque principal e Inter no texto corrido. O que a referência ensina é o contraste entre um título alto e estreito, em caixa alta, e um texto corrido neutro. Os três conceitos da Etapa 03 testam esse contraste com famílias diferentes, listadas em `docs/conceitos.md`.

## Etapa 04: design system do conceito Sinal

Aprovado em 17/12/2026 (aprovação 3). Arquivos em `prototipos/design-system/`: `tokens.css` é a fonte da verdade (vira `src/styles/tokens.css` no Astro), `componentes.css` traz os componentes base e `index.html` mostra tudo nos dois temas, com o contraste medido na própria página.

### Cores por tema

Cada token tem um valor para o claro e outro para o escuro, escritos com `light-dark()`. Sem escolha manual, o site segue o sistema; a escolha manual grava `data-tema` no `<html>` e fica salva.

| Token | Claro | Contraste | Escuro | Contraste | Uso |
|---|---|---|---|---|---|
| `--cor-fundo` | #F5F7FA | | #171A21 | | Fundo das páginas |
| `--cor-superficie` | #FFFFFF | | #1E222B | | Cartões |
| `--cor-texto` | #171A21 | 16,22 | #F5F7FA | 16,22 | Texto principal |
| `--cor-apoio` | #5B6372 | 5,63 | #A8B0BE | 7,97 | Texto secundário e rótulos |
| `--cor-link` | #233E9C | 8,73 | #7A96F0 | 6,18 | Links no texto |
| `--cor-botao` | #4169E1, texto branco | 4,85 | #7A96F0, texto grafite | 6,18 | Ação principal |
| `--cor-onda` | #4169E1 | 4,52 | #7A96F0 | 6,18 | Sinal limpo, caminhos, destaques |
| `--cor-ponto` | #0E7490 | 4,99 | #22D3EE | 9,63 | Fim do sinal e disponibilidade, nunca em texto |
| `--cor-foco` | #4169E1 | 4,52 | #22D3EE | 9,63 | Contorno de foco do teclado |
| `--cor-erro` | #B42318 | 6,13 | #FF8A80 | 7,63 | Avisos de erro |
| `--cor-sucesso` | #157F3D | 4,73 | #5EE39A | 10,72 | Confirmações |

Contraste medido sobre o fundo do tema (o do botão, entre o texto e o próprio botão). Texto comum passa de 4,5:1; onda, ponto e foco passam de 3:1, o mínimo para elementos gráficos. No claro, o ciano vira #0E7490, porque o #22D3EE dá 1,68:1 sobre o off-white. Sem sombras: a separação vem da cor da superfície.

### Tipografia

- Anton nos títulos, sempre em caixa alta. Geist (400 a 600) no texto e na interface. Geist Mono nos rótulos e dados técnicos. As três têm licença SIL Open Font License e cobrem os acentos do português.
- Escala fluida, do celular (360 px) ao desktop (1440 px): nome 58 a 136 px (21vw no celular), título de página 42 a 104 px, slogan 32 a 64 px, seção 32 a 48 px, subtítulo 22 a 28 px, destaque 17 a 21 px. Corpo fixo em 17 px, notas em 15 px, rótulos em 13 px.
- Linhas de leitura com até 62 caracteres.
- No protótipo as fontes vêm do Google Fonts. No site ficam hospedadas no próprio domínio, em woff2 com subconjunto latino e fonte de reserva com métricas ajustadas; a ferramenta para isso se decide na arquitetura.

### Espaço e formas

Base de 4 px (4, 8, 12, 16, 24, 32, 48, 64, 96). Espaço entre seções de 56 a 104 px e margem lateral de 20 a 72 px, ambos fluidos. Largura máxima de 1240 px. Botões em pílula, cartões com 10 px de canto, detalhes menores com 8 px. Toda área de toque tem pelo menos 44 × 44 px.

### Componentes

Botão cheio (um por tela, para a ação principal) e de contorno, com estados normal, hover, foco, ativo e desabilitado; botão de ícone; botão de texto; seletor de idioma; troca de tema; perfis com ícone; marcador de disponibilidade; leituras (a ficha rápida); cartão de projeto; contato (WhatsApp, e-mail e copiar); caminho do sinal; onda.

Ajustes da Etapa 05: o cartão de projeto vira uma coluna em telas de até 760 px, e as leituras desenham as linhas nas bordas de cada item, para que uma célula vazia fique aberta. Detalhes em `docs/wireframes.md`.

Ícones de marca vêm do Simple Icons (GitHub, LeetCode, Duolingo, WhatsApp) e do kit do LinkedIn. Os de interface usam grade de 24 px, traço de 1,75 px e pontas arredondadas.
