# Registro de decisões

Decisão nova entra no topo, com data e motivo.

| Data | Decisão | Motivo |
|---|---|---|
| 18/12/2026 | Carreira no Sobre em lista simples: logo, cargo e empresa, período à direita | Escolha do Emanuel entre 25 propostas; leitura mais rápida para recrutador |
| 18/12/2026 | Hospedagem na Cloudflare (Workers com assets estáticos) no lugar da Vercel | Escolha do Emanuel. Build pelo Workers Builds ligado ao GitHub; cabeçalhos em public/_headers; configuração em wrangler.jsonc |
| 18/12/2026 | Deploy pelo GitHub Actions com token criado no painel da Vercel, sem depender da CLI no computador | A CLI local entra numa conta da Vercel que não vê o time emanuel-maestre, onde está o projeto do portfólio |
| 18/12/2026 | Cada envio para a main gera prévia; o domínio oficial só é publicado à mão, pela aba Actions | Publicar exige aprovação do Emanuel, e o build de produção trava enquanto houver [PENDENTE] |
| 18/12/2026 | CSP do próprio Astro (meta tag com hash dos scripts e estilos) e cabeçalhos de segurança no vercel.json | Bloqueia script de terceiros sem manter lista de hashes à mão |
| 18/12/2026 | DNS do domínio fica na Locaweb: registro A do domínio raiz para `216.198.79.1` e CNAME do `www` para o endereço que a Vercel indicou. Os três domínios foram verificados na Vercel, com certificado HTTPS emitido | Configurado por Emanuel no painel da Locaweb |
| 18/12/2026 | Currículo em PDF com uma página A4 | Recrutador lê mais rápido, e todo o conteúdo coube com o estilo de impressão compacto |
| 18/12/2026 | PDFs e testes locais com o Edge do Windows; Chromium do Playwright só no CI | Evita baixar outro navegador no computador do Emanuel |
| 18/12/2026 | Frase "estou aberto a oportunidades no Brasil e no exterior" retirada do Sobre (PT e EN) | Pedido do Emanuel, como já tinha sido feito na Home |
| 18/12/2026 | Sem estudo de caso: nenhuma página por projeto. O cartão em Projetos e na Home leva direto ao site publicado ou ao código | Pedido do Emanuel. Substitui as decisões anteriores sobre o estudo de caso |
| 18/12/2026 | Dados do perfil em `src/content/perfil/`, um YAML por seção | Esquema de validação próprio para cada seção |
| 18/12/2026 | Transição entre páginas com a View Transition nativa (CSS), sem o roteador do Astro | Zero JavaScript e sem reiniciar os scripts a cada página |
| 18/12/2026 | Build de produção marcado por `SITE_PRODUCAO=1`; só ele falha com `[PENDENTE]` | Prévias e o ambiente local continuam mostrando o que falta |
| 18/12/2026 | Resultado do estudo de caso opcional; a seção some sem ele | As métricas só existem depois da publicação, e a publicação não pode ter `[PENDENTE]` |
| 18/12/2026 | Arquitetura da Etapa 06 aprovada por Emanuel, com build, testes, PDFs e deploy pelo GitHub Actions e sem GSAP | Pedido para seguir com o projeto depois da proposta em `docs/arquitetura.md` |
| 17/12/2026 | Frase "Aberto a oportunidades no Brasil e no exterior." retirada da Home (PT e EN) | Pedido do Emanuel. O texto do Sobre continua com a frase "estou aberto a oportunidades no Brasil e no exterior" |
| 17/12/2026 | Wireframes da Etapa 05 aprovados por Emanuel | Revisão das 8 páginas em `prototipos/wireframes/` |
| 17/12/2026 | Etapa 05 feita: wireframes navegáveis das 8 páginas da Fase 1 em `prototipos/wireframes/`, com os componentes reais | Avaliar a estrutura já com a aparência final, em 360, 768 e 1440 px |
| 17/12/2026 | Menu do celular em `<dialog>` modal, com o estado lido do atributo `open` | Foco preso e Esc nativos; o evento `close` não chegou em um dos testes |
| 17/12/2026 | Cartão de projeto clicável por inteiro, pelo link do título | Alvo de toque maior sem repetir links para leitores de tela |
| 17/12/2026 | Leituras e ficha do estudo de caso com linhas nas bordas dos itens | Com número ímpar de itens, o fundo cinza da grade aparecia como um bloco vazio |
| 17/12/2026 | Onda da Home encurtada para 1.000 ms após 200 ms de espera (antes 1.700 ms após 350 ms) | A seção 06 limita a animação de entrada da Home a 1,2 s |
| 17/12/2026 | Aprovação 3: design system do conceito Sinal (`prototipos/design-system/`), com temas claro e escuro, tokens de cor, tipografia, espaço e movimento, e componentes. Detalhes em `docs/design-system.md` e `docs/motion.md` | Aprovado por Emanuel |
| 17/12/2026 | Sem formulário de contato. O contato é pelo WhatsApp (canal principal, link `wa.me` com mensagem pronta) e por e-mail (`mailto:`, com Gmail e Outlook na web e botão de copiar como alternativas). Saem Astro Actions, Resend, Turnstile e o adaptador da Vercel; o site fica todo estático. A variável do telefone passa a se chamar `TELEFONE_CONTATO` e alimenta o PDF e o botão do WhatsApp | Pedido do Emanuel. O site fica com menos peças para manter e não guarda dados de ninguém |
| 17/12/2026 | Aprovação 2: conceito visual B, Sinal (`prototipos/b-sinal/`). Anton nos títulos, Geist no texto, Geist Mono nas leituras, fundo grafite e onda que vira sinal limpo na abertura | Escolhido por Emanuel entre os três protótipos |
| 17/12/2026 | Aprovação 1: os 7 pontos da seção 6 de `docs/mapa-do-site.md` (rotas PT/EN, menu, linha descritiva, frase de disponibilidade, texto do Sobre, habilidades dentro de Sobre e Currículo, link para o código no rodapé) | Aprovado por Emanuel |
| 17/12/2026 | Código do site no repositório público `emanuelmaestre/emanuelmaestre.com.br` | O código também serve de prova técnica para recrutadores |
| 17/12/2026 | README de apresentação publicado em `emanuelmaestre/emanuelmaestre` (aparece no perfil do GitHub) | Autorizado por Emanuel; link do site e e-mail entram quando estiverem funcionando |
| 17/12/2026 | Repositório iniciado e prompt mestre v2 dividido em `CLAUDE.md` e `docs/` | Cada sessão do Claude Code carrega as regras sem depender do histórico da conversa |
| 17/12/2026 | Projetos entram aos poucos, com estrutura pronta e guia em `docs/como-preparar-projetos.md` | Emanuel ainda vai organizar o GitHub |
| 17/12/2026 | LeetCode só com ícone e link, sem estatísticas | O perfil ainda não tem problemas resolvidos |
| 17/12/2026 | Duolingo: o site não mostra atividade do app; mostra a nota do Duolingo English Test quando houver | Não existe API oficial, e o que interessa ao recrutador é o nível comprovado |
| 17/12/2026 | Telefone só no PDF do currículo, pela variável `CURRICULO_TELEFONE` | Autorizado por Emanuel; fora do repositório para reduzir exposição |
| 17/12/2026 | Site em português e inglês desde o lançamento | Emanuel quer vagas no exterior |
| 17/12/2026 | Site não mostra cargo-alvo, nível nem modalidade | Decisão do Emanuel |
| 17/12/2026 | Linha descritiva proposta: "Engenheiro da Computação · IA e Automação · Dados" | Usa só formação e áreas confirmadas, já que não há cargo-alvo |
| 17/12/2026 | Experiência mostra só empresa, cargo e período | Decisão do Emanuel; desafios e relatórios da empresa entram depois |
| 17/12/2026 | Foco em emprego; página de Serviços fica para o futuro | Emanuel está procurando emprego |
| 17/12/2026 | Currículo em PDF gerado a partir da página HTML do site | Uma única fonte; o PDF antigo (Photoshop, 30 MB) é pesado e lido fora de ordem por sistemas de recrutamento |
| 17/12/2026 | Documentos com CPF, RG ou data de nascimento nunca são publicados como estão | Proteção de dados pessoais |
| 17/12/2026 | Stack: Astro 7, TypeScript 6, CSS nativo, GSAP, Vercel, Resend, Turnstile, Umami (detalhes em `docs/stack.md`) | Site estático e leve, custo zero além do domínio |
| 17/12/2026 | Sem Supabase na fase 1 | O site não guarda dados; arquivos ficam no repositório e na CDN da Vercel |
| 17/12/2026 | Hospedagem na Vercel, plano Hobby | Escolha do Emanuel; portfólio pessoal sem venda de serviços se encaixa no Hobby |
| 17/12/2026 | JavaScript incluído nas habilidades | Pedido do Emanuel; o próprio site serve de prova |
| 17/12/2026 | LeetCode como perfil externo, com ícone e link | Pedido do Emanuel |
| 17/12/2026 | Duas pós-graduações separadas (IA e Automação; Big Data) | O prompt v1 tratava as duas como uma só |
| 19/12/2026 | Sobre e resumo do currículo citam os focos de carreira (SWE, FDE, AI Engineering, DevOps/Cloud/Platform) | Pedido do Emanuel; são áreas de interesse, sem cargo, nível ou modalidade, então a regra 3 continua valendo |
| 19/12/2026 | Página Contato removida; contato (WhatsApp, e-mail e copiar) no rodapé de todas as páginas | Pedido do Emanuel; menos uma página e o contato fica a um clique de qualquer lugar. /contato/ redireciona para /#contato |
| 19/12/2026 | Card de contribuições do GitHub na Home, antes da Carreira | Pedido do Emanuel; dados públicos do GitHub (4.057 contribuições no último ano). O build atualiza com GITHUB_TOKEN; sem ele, usa src/dados/github.json |
| 19/12/2026 | Menu só com Início e Projetos; sem botão Contato no topo. Currículo abre num visor com botão de baixar (no celular abre o PDF direto). Selo verde de concluído nas certificações | Pedido do Emanuel; Big Data, Python, Android e Java confirmados como concluídos |
| 19/12/2026 | Sem sobretítulos em inglês; Privacidade refeita (Cloudflare, sem estatísticas ativas, dados no navegador); roteiro de auditoria em docs/auditoria.md | Pedido do Emanuel; a Privacidade citava a Vercel e o Umami, que não estão em uso |
| 19/12/2026 | Minijogo original (dinossauro pulando bugs) na 404 e sem internet, via service worker; selo de capelo nos concluídos; efeitos de mouse só em aparelhos com mouse | Pedido do Emanuel; o jogo segue o gênero do jogo do Chrome sem copiar personagem nem visual |
| 19/12/2026 | Certificados publicados só como cópias com RG, CPF, data de nascimento, RA e assinatura removidos; linha "Certificado" azul quando existe e cinza quando falta; card de Projetos como janela de navegador; Cloudflare no lugar da Vercel | Pedido do Emanuel e regra 4 (LGPD) |
| 20/12/2026 | Carreira com síntese por cargo e 18 casos no método STAR (2 em destaque por cargo, o resto em "Ver mais casos"); currículo não mudou | Pedido do Emanuel; fonte: entrevista revisada por ele. O briefing privado não entra no repositório |

## 21/12/2026: Cal Sans nos títulos

Anton saiu e a Cal Sans (fonte do cal.com, licença OFL, via Google Fonts) entrou nos títulos, sem caixa alta e com espaçamento negativo. O texto corrido continua em Geist, porque a Cal Sans só tem um peso e foi feita para títulos. Motivo: pedido do Emanuel de espelhar o cal.com. Plano das próximas etapas em `docs/plano-ajuste-calcom.md`.

## 21/12/2026: etapas 2 a 4 do ajuste pelo cal.com

Botões com cantos de 12 px, borda de 1 px e peso 500. Cards com borda fina e sombra leve. No tema claro, o fundo passou a branco, o texto a #242424 e o apoio a #6A6E78 (contraste 5,1:1). O azul fica nos links e no botão principal. O espaço entre seções aumentou e a medida do texto passou a 60 caracteres. O tema escuro não mudou. Motivo: pedido do Emanuel, aprovado no chat.

## 21/12/2026: auditoria final do ajuste pelo cal.com

Lighthouse (celular): acessibilidade 100, boas práticas 100. Os links de ação do visor de certificados ganharam href="#" porque eram âncoras sem destino até o JavaScript preencher. A imagem de compartilhamento (OG) e os prints do card do portfólio foram refeitos com a Cal Sans. Testes: 12 unitários e 69 de ponta a ponta passaram.

## 22/12/2026: abertura nova na Home

A Home ganhou uma abertura animada, o hero com ondas e cubo desenhados pelo Emanuel e um Sobre mais curto. Um mascote provisório chegou a entrar e saiu no mesmo dia, a pedido do Emanuel. Na frase do slogan, "meu código" é digitado entre chaves, em fonte de código. Currículo e WhatsApp formam um grupo só nas duas primeiras telas. Do Sobre para baixo nada mudou, e as outras páginas seguem com o cabeçalho antigo. A abertura aparece uma vez por visita, pode ser pulada com clique ou tecla e não aparece em links para uma seção, para quem vai contratar não esperar toda vez. O texto do Sobre foi encurtado e a cidade ficou só no rodapé. Com movimento reduzido, as animações ficam paradas. Testes: 12 unitários e 72 de ponta a ponta passaram. Motivo: pedido do Emanuel.

## 26/12/2026: Carreira só com casos de tecnologia (prévia)

Dos 18 casos STAR, ficaram 5: agente de IA no atendimento, sistema próprio de ferramentas, agente de prospecção, pedido automático de avaliação no Google e backups na nuvem. São os que mostram tecnologia resolvendo problema da empresa, nas áreas que o Emanuel procura. Os três cargos continuam, com a síntese de cada um. Os outros 13 casos estão no commit 05437e6.

O visor saiu: as quatro etapas ficam no próprio card, com o Resultado já aberto. Cada etapa tem um desenho em pontos (`src/scripts/casos-formas.ts`). Onde há número confirmado, cada ponto vale uma unidade: 130 contatos e 243 avaliações. Motivo: pedido do Emanuel, para o recrutador ver primeiro o que conta para a vaga.

Depois, no mesmo dia: a seção ganhou uma linha do tempo de 2011 a 2026, com a largura de cada faixa igual ao período, e os cargos passaram a ficar agrupados por empresa (Gerente e Assistente juntos na Padrão Prático). Os três casos sem número mostram o antes e depois em palavras, só com fatos já confirmados. Estimativa sem confirmação do Emanuel não entra (regra 2).

Em 27/12/2026, a linha do tempo em pontos saiu, porque repetia os cargos que apareciam logo abaixo. Um card só reúne as duas empresas, os três cargos, os períodos e as sínteses. Os cinco casos vêm depois, juntos, e cada um diz a empresa onde aconteceu. As abas S, T, A e R e os desenhos em pontos também saíram: cada caso mostra o que ele fez, em até duas frases curtas, e o Antes e o Depois lado a lado, sem precisar clicar. O código dos desenhos em `prototipos/carreira-pontos/`. Motivo: pedido do Emanuel, para o entrevistador entender de uma vez.

## 27/12/2026: página de casos (prévia)

A Carreira ganhou o botão "Ver os casos completos", que abre `/casos/` (`/en/cases/`). A página traz os 5 casos de tecnologia com o STAR inteiro, sem abas, e um índice no topo. Serve ao entrevistador e tem título e descrição próprios para busca. Para ATS quase não muda, porque esses filtros leem o currículo. Os outros 13 casos ficam de fora. Motivo: pedido do Emanuel.

No mesmo dia, os casos saíram da Home. Cada cargo com casos tem um link azul com uma estrela e a palavra STAR, no estilo do "Certificado" (opção 4 de 10, em `prototipos/botao-star/`), no lugar do botão azul. Na página, os casos ficam agrupados por cargo, com o logo da empresa em cada um e as letras S, T, A e R em destaque. O Assistente não tem link porque não tem caso de tecnologia.

## 27/12/2026: abertura, fade in, títulos e nuvem (prévia)

A abertura (tela preta) volta a aparecer sempre que alguém entra no site ou recarrega a Home. Antes era uma vez por visita, e um link com seção já gastava essa vez. Ela continua fora dos links para uma seção e da navegação interna, para não atrasar quem vai contratar.

Os blocos abaixo da dobra aparecem subindo com a rolagem em todas as páginas (`src/scripts/aparecer.ts`). Ficam de fora as partes que já têm entrada própria. Cada bloco leva 1,1 s, e os quadros das Habilidades entram um por vez.

Os títulos dos casos têm no máximo três palavras. O caso das avaliações não usa "automáticas", para não parecer avaliação falsa.

O caso da Keiji Nissan compara gasto anual: cerca de R$ 25 mil em fitas e cerca de R$ 300 por TB na nuvem (R$ 25 por mês x 12, conta do Glacier na seção de 26/12/2026). A AWS foi a referência porque tinha 31% do mercado mundial no primeiro trimestre de 2016 (Synergy Research). São preços de referência: a nuvem que a empresa contratou e o volume não foram confirmados, e a nota do card diz isso. Motivo: pedidos do Emanuel.

## 26/12/2026: cubo removido da abertura (prévia)

O cubo 3x3 saiu do fundo da Home e da tela de carregamento, a pedido do Emanuel. Ficam as três ondas, o computador e o chip.

## 26/12/2026: valor estimado no caso dos backups (prévia)

A pedido do Emanuel, o caso dos backups mostra em reais o gasto com fitas. Dados dele: fitas HP, cada uma servia para um dia, troca manual todo dia. Conta: cerca de 250 dias úteis por ano x cerca de R$ 100 por fita = cerca de R$ 25 mil por ano. Ele confirmou que a empresa comprava pacotes e usava uma fita nova por dia. Ele não lembra o modelo.

Base do preço: edital do Pregão 05/2012 da PGFN, com médias de R$ 92,90 (LTO-3) e R$ 111,80 (LTO-4), e ata 001/2015 da Secretaria de Fazenda do DF, com R$ 89,69 por fita LTO-5 em 12/02/2016, num registro de 3.000 unidades. O padrão LTO tinha 96% do mercado de fitas em 2014 (SCCG, via StorageNewsletter), por isso serviu de referência. R$ 100 fica no meio dos preços encontrados, e pacote pequeno costuma sair mais caro por unidade do que 3.000 fitas.

O card diz que é estimativa, mostra a conta e avisa que não inclui a nuvem. Não usa a palavra "economia" porque o custo real da nuvem não foi confirmado.

Preço da nuvem, a pedido do Emanuel: referência do Amazon Glacier, US$ 0,007 por GB por mês nos Estados Unidos (tabela da AWS arquivada em 20/03/2016 no Wayback Machine) x 1.024 GB x R$ 3,4833 (dólar médio de 2016, Banco Central, série 3694) = cerca de R$ 25 por mês por TB, sem impostos, requisições nem recuperação de arquivos. O Glacier só chegou a São Paulo em novembro de 2018. A primeira versão usava o Amazon S3 em São Paulo (cerca de R$ 145); mudou porque ele pediu a opção mais indicada e barata para backup. Ele não sabe qual nuvem a Keiji Nissan contratou nem o volume guardado, então o card só compara preços: não diz que foi a AWS e não mostra economia líquida.

A Tarefa dizia que a nuvem custaria mais. A frase saiu porque ele contou que o objetivo era acabar com a troca manual das fitas.

Cores das métricas: cinza no antes e verde no depois. O vermelho foi testado e ficou de fora, porque fazia os números de antes parecerem erro.

## 27/12/2026: um fundo só no site inteiro (prévia)

Pedido do Emanuel: depois do Sobre o fundo mudava e o site perdia a unidade. Havia três fundos: papel com textura e ondas na abertura, papel liso nas Certificações e branco das Habilidades em diante (no escuro, um preto azulado).

- O papel da abertura (`#F2F1ED` no claro, `#171717` no escuro) virou o fundo de todas as páginas, em `tokens.css`. Os cards continuam brancos no claro e um tom acima no escuro. O cinza de apoio e o verde de sucesso escureceram um pouco para manter o contraste.
- Na Home, a textura fica fixa atrás de tudo. Depois do Sobre, as três ondas viram três laços que descem a página com a rolagem: atravessam o espaço vazio acima de cada título, descem pela margem lateral e entram na seção seguinte pelo outro lado. Assim não passam atrás dos cards nem do texto.
- No fim da página os pontinhos dos laços escrevem "{ meu código }" (em inglês, "{ my code }"), a frase da abertura.
- Os blocos entre as seções saíram, a pedido do Emanuel. Ficaram só antes do rodapé.
- O caso de backup cita a AWS pelo nome. É a referência de preço da época; o provedor usado pela Keiji Nissan não foi confirmado.

## 27/12/2026: publicação

O Emanuel aprovou a prévia e pediu para publicar. Vão para o site as Certificações, Habilidades, Contribuições e Carreira novas, a página de casos, o fade in, o fundo único e os laços. Ficam fora do repositório os protótipos, o mascote e o material de referência.
