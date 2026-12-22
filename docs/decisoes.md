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
