# Etapa 03: três conceitos visuais

Escolhido em 17/12/2026 (aprovação 2): B, Sinal. Os conceitos A e C ficam registrados como alternativas. Depois disso o formulário de contato saiu do site (ver `docs/decisoes.md`); as linhas sobre formulário abaixo ficam só como registro da comparação.

Os três partem do slogan, que descreve uma transformação: entra um problema, sai uma solução. Cada um tem um protótipo navegável em `prototipos/`, com a Home e um estudo de caso (este site), em desktop e celular. Os textos são os aprovados na Etapa 02. Os protótipos estão só em português; o inglês entra no desenvolvimento.

Para ver: abra `prototipos/index.html` no navegador, ou rode `python -m http.server 4321 --directory prototipos` e acesse http://localhost:4321.

Critérios para comparar: a ideia central em uma frase, o movimento-assinatura, como o conceito aparece em cinco lugares (Home, estudo de caso, currículo, formulário, 404), a versão de celular e o custo em performance.

## A. Esquemático

Ideia: o portfólio é uma prancha de engenharia, e cada página é uma folha cotada.

| Item | Decisão |
|---|---|
| Cores | Papel off-white #F5F7FA, tinta grafite #171A21, traço azul royal #4169E1, links em azul profundo #233E9C |
| Tipografia | Barlow Condensed nos títulos, Barlow no texto, IBM Plex Mono nas cotas e anotações |
| Movimento-assinatura | Linhas de cota desenham a si mesmas e medem elementos reais da página. A medida do nome muda quando a janela muda de tamanho |
| Home | Folha com moldura e carimbo (o carimbo diz em qual folha você está); ficha rápida como tabela de especificações |
| Estudo de caso | Arquitetura como desenho esquemático, com blocos e conectores ortogonais |
| Currículo | Folha A4 com carimbo, pronta para impressão |
| Formulário | Campos como linhas de preenchimento de uma folha técnica |
| 404 | "Folha não encontrada", com o carimbo marcando a folha que falta |
| Celular | Moldura mais fina, carimbo vira faixa no topo, cotas na vertical |
| Custo | SVG e cerca de 2 KB de JavaScript |

## B. Sinal

Ideia: o problema chega como ruído, e o código devolve um sinal limpo.

| Item | Decisão |
|---|---|
| Cores | Fundo grafite #171A21, texto off-white #F5F7FA, apoio prata #A8B0BE, sinal em royal claro #7A96F0, ciano #22D3EE só no ponto do sinal resolvido |
| Tipografia | Anton nos títulos, Geist no texto, Geist Mono nas leituras |
| Movimento-assinatura | Uma onda ruidosa embaixo do slogan se organiza em sinal limpo na abertura. Com mouse, o cursor gera ruído que o sinal filtra |
| Home | Slogan grande; ficha rápida como painel de leituras de um osciloscópio |
| Estudo de caso | Arquitetura como caminho do sinal: entrada, processamento, saída |
| Currículo | Versão clara para leitura e impressão, com a onda limpa como assinatura |
| Formulário | Ao enviar, um pulso percorre a linha até o destino |
| 404 | "Sem sinal", com a linha reta |
| Celular | Onda mais simples, sem interação de cursor; leituras em coluna |
| Custo | Um canvas, pausado fora da tela, e cerca de 3 KB de JavaScript |

## C. Sistema aberto

Ideia: o site mostra como foi construído.

| Item | Decisão |
|---|---|
| Cores | Fundo branco #FFFFFF, texto grafite #171A21, inspetor em azul royal #4169E1 com texto branco |
| Tipografia | Archivo (fonte variável com eixo de largura) nos títulos e no texto, JetBrains Mono nas etiquetas do inspetor |
| Movimento-assinatura | O botão "Ver por dentro" revela a grade, os componentes, os tokens de tipografia e métricas reais de carregamento medidas no navegador; o título muda de largura ao abrir o inspetor |
| Home | Layout suíço limpo; o inspetor é o momento memorável |
| Estudo de caso | Camadas que se abrem: interface, componentes, conteúdo, build, hospedagem |
| Currículo | Limpo; no modo inspetor, mostra de onde vem cada dado |
| Formulário | No modo inspetor, mostra a validação e o caminho da mensagem |
| 404 | O inspetor aponta o componente que não existe |
| Celular | Botão do inspetor fixo embaixo, ao alcance do polegar; métricas em painel inferior |
| Custo | Sem canvas, cerca de 4 KB de JavaScript |
