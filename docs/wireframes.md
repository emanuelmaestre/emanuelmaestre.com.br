# Etapa 05: wireframes responsivos

Feitos e aprovados em 17/12/2026, com os componentes e tokens do design system aprovado (aprovação 3). Estão em `prototipos/wireframes/` e abrem em `http://localhost:4321/wireframes/index.html` com o servidor de protótipos.

Cabeçalho, menu e rodapé saem de `prototipos/wireframes/gerar.py` (rode `python prototipos/wireframes/gerar.py .` na raiz do projeto depois de mudar o script). A faixa cinza no topo de cada página e as notas tracejadas existem só para a revisão. O botão "Esconder notas" mostra a página como ela vai ficar. Os wireframes estão em português; a versão em `/en` repete a mesma estrutura com o texto em inglês do `docs/mapa-do-site.md`.

## Páginas

| Arquivo | Rota no site | O que tem |
|---|---|---|
| `index.html` | `/` e `/en/` | Abertura (nome, linha descritiva, slogan com a onda, Baixar currículo, Ver projetos, perfis), ficha "Em resumo", projetos em destaque, chamada final com WhatsApp e e-mail |
| `projetos.html` | `/projetos/` e `/en/projects/` | Lista de cartões; o filtro por área aparece com mais de seis projetos |
| `caso.html` | `/projetos/<projeto>/` | Ficha (tipo, ano, papel, código), resumo em três linhas, contexto, caminho do sinal, decisões e o que ficou de fora, tecnologias, resultado, o que faria diferente, chamada final |
| `sobre.html` | `/sobre/` e `/en/about/` | Foto e texto aprovados, habilidades, formação e cursos livres, experiência, certificados, idiomas |
| `curriculo.html` | `/curriculo/` e `/en/resume/` | PDF em português e inglês, data da última atualização, currículo em HTML com estilo próprio para impressão |
| `contato.html` | `/contato/` e `/en/contact/` | WhatsApp, e-mail com copiar e saída pelo Gmail ou Outlook na web, perfis |
| `privacidade.html` | `/privacidade/` e `/en/privacy/` | O que o site coleta, estatísticas, hospedagem, WhatsApp e e-mail, com quem falar |
| `404.html` | qualquer rota inexistente | "Esta página não existe.", onda em ruído parado, links para o início e para os projetos |

## Estrutura comum

- Cabeçalho fixo no topo. No desktop: marca, Projetos, Sobre, Currículo, PT/EN, tema e o botão Contato. Abaixo de 861 px: marca, Contato e o botão de menu.
- Menu do celular em `<dialog>` modal: foco preso e Esc vêm do navegador, a rolagem da página trava e o foco volta ao botão ao fechar. O estado acompanha o atributo `open`, porque o evento `close` nem sempre chega.
- Rodapé com contato, perfis (GitHub, LinkedIn, LeetCode), currículo, privacidade e o código deste site.
- Uma ação principal por tela (botão cheio). As outras usam contorno.

## Conteúdo ainda pendente

Aparece marcado como `[PENDENTE]` e trava o build de produção até ser preenchido ou retirado:

- nota do teste de inglês (Home, Sobre, Currículo);
- foto profissional (Sobre);
- certificado de conclusão da pós em Big Data (Sobre);
- links de validação dos certificados (Sobre);

O estudo de caso saiu do site em 18/12/2026, a pedido do Emanuel; a página `caso.html` do wireframe ficou só como registro.

## Testes feitos

- 8 páginas em 360, 768 e 1440 px, nos temas claro e escuro: nenhuma rolagem horizontal.
- Alvos de toque com pelo menos 44 px nas três larguras. A exceção são os links dentro de parágrafos, permitida pela WCAG.
- Home em 360 × 640: nome, linha descritiva, slogan, os dois botões e os perfis cabem na primeira tela.
- Menu do celular: abre, prende o foco, fecha com Esc e com o X, devolve o foco e solta a rolagem.
- Movimento reduzido: a onda aparece limpa na hora e o caminho do sinal acende com transição de 150 ms.
- Impressão do currículo: sem cabeçalho, rodapé e botões, texto preto em fundo branco e duas colunas, mesmo com o tema escuro ativo.
- Um título `h1` por página e nenhum salto de nível nos títulos.

## Ajustes no design system feitos nesta etapa

- Onda da Home: 1.000 ms depois de 200 ms de espera, para respeitar o limite de 1,2 s da seção 06.
- Cartão de projeto: em telas de até 760 px vira uma coluna (a regra ficava só na página do design system).
- Leituras: as linhas da grade passaram para as bordas de cada item. Com número ímpar de itens, a célula vazia fica aberta em vez de virar um bloco cinza.
