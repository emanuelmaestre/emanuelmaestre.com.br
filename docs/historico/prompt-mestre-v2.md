> Versão completa do prompt mestre v2, guardada só para consulta. A fonte de verdade agora é o `CLAUDE.md` com a pasta `docs/`.

# Projeto Emanuel Maestre

Prompt mestre, versão 2.0, para Claude Code

## 00. Como usar este documento

Este arquivo é a fonte de verdade do projeto. Na Etapa 01, divida-o em arquivos dentro do repositório para que cada sessão nova do Claude Code carregue as regras sem depender do histórico da conversa:

- `CLAUDE.md`: identidade, proibições, regra de não inventar dados e estilo de escrita.
- `docs/estrategia.md`: público, oferta, jornadas e arquitetura da informação.
- `docs/design-system.md` e `docs/motion.md`: tokens, componentes e linguagem de movimento.
- `docs/decisoes.md`: registro de decisões com data e motivo.
- `docs/pendencias.md`: conteúdo que Emanuel ainda precisa fornecer.

Os requisitos têm três níveis: [OBRIGATÓRIO] entra no lançamento, [DESEJÁVEL] entra se não atrasar o lançamento, [FUTURO] fica registrado para depois.

Quando dois requisitos entrarem em conflito, decida nesta ordem:

1. Clareza para quem vai contratar.
2. Acessibilidade.
3. Performance.
4. Motion e efeitos visuais.

## 01. Objetivo

O site existe para que Emanuel Maestre seja contratado. Há duas formas de contratação, e o site precisa atender as duas sem confundir nenhuma:

- Emprego: recrutadores, tech leads e gestores avaliando Emanuel para uma vaga.
- Projeto: empresas e empreendedores que precisam resolver um problema com tecnologia (projeto fechado, consultoria ou trabalho recorrente).

Prioridade definida por Emanuel em 17/12/2026: ele está procurando emprego. A vaga é a porta principal em todas as decisões. Projetos para clientes ficam em segundo plano: aparecem como motivo no formulário de contato e só ganham página própria numa fase futura.

Antes de aprovar qualquer decisão de design, motion ou conteúdo, pergunte: isso aumenta a chance de alguém baixar o currículo ou entrar em contato? Se a resposta for não, a decisão precisa de outra justificativa forte.

O próprio site é a primeira prova técnica do Emanuel. Ele entra no portfólio como estudo de caso, com arquitetura, design system, motion e métricas medidas.

Conversões que o site deve medir:

- Envio do formulário de contato.
- Clique em "copiar e-mail".
- Download do currículo em PDF.
- Cliques em LinkedIn, GitHub e LeetCode.
- Leitura de estudo de caso até o fim.

## 02. Identidade oficial

- Marca pessoal: Emanuel Maestre.
- Domínio: emanuelmaestre.com.br.
- E-mail: contato@emanuelmaestre.com.br.
- Slogan: Seu problema, meu código.
- Perfis: GitHub, LinkedIn e LeetCode (links a fornecer).
- Idiomas: português do Brasil e inglês desde o lançamento, porque Emanuel busca vagas no exterior. Os textos em inglês são escritos em inglês natural, não traduzidos palavra por palavra.

O slogan fala com quem tem um problema para resolver, mas não diz a um recrutador o que Emanuel faz. Por isso ele sempre aparece junto de uma linha descritiva. Emanuel decidiu não exibir cargo-alvo nem modalidade de contratação, então a linha usa formação e áreas confirmadas. Proposta: "Engenheiro da Computação · IA e Automação · Dados" (em inglês: "Computer Engineer · AI & Automation · Data"). Só mude com dados confirmados.

A identidade cobre Engenharia da Computação, software, hardware, automação, inteligência artificial, Big Data, arquitetura de sistemas, UI/UX e tecnologia aplicada a negócios. Essa amplitude entra na narrativa (Sobre, estudos de caso, Laboratório), enquanto a Home fica na linha descritiva acima. Hipótese de diferencial a validar com Emanuel, tirada do currículo: gerente administrativo desde 2017 (financeiro, fiscal, compras, departamento pessoal) com formação em Engenharia da Computação e pós-graduações em IA e Automação e em Big Data. Ele conhece por dentro os processos que pretende automatizar. Os dados confirmados ficam em `docs/perfil-confirmado.md`.

## 03. Público e o que cada um precisa

| Visitante | Costuma chegar por | Quer descobrir rápido | Ação esperada |
|---|---|---|---|
| Recrutador | LinkedIn (muitas vezes no celular), vaga, indicação | Cargo, stack, experiência, disponibilidade, cidade ou remoto | Baixar currículo, abrir LinkedIn, contato |
| Tech lead ou gestor técnico | Link no currículo, GitHub | Como ele pensa, qualidade do código, decisões técnicas | Ler estudo de caso, abrir GitHub e LeetCode |
| Cliente (empresa ou empreendedor) | Busca, indicação, redes | Se ele resolve o problema, como funciona, prazo, confiança | Formulário de projeto |
| Parceiro | Indicação | Áreas de atuação e forma de trabalho | Contato |

Jornadas principais:

- Recrutador, em até 30 segundos: Home, ficha rápida, currículo em PDF.
- Tech lead, em 3 a 5 minutos: Home, projeto em destaque, estudo de caso, GitHub.
- Cliente: Home ou busca, Serviços, projeto parecido com o problema dele, formulário.

## 04. Oferta e posicionamento [OBRIGATÓRIO antes do design]

Defina com Emanuel, antes de qualquer tela:

- Cargo-alvo e nível: não aparecem no site, por decisão do Emanuel.
- Modalidades (CLT, PJ, presencial, híbrido, remoto, mudança): não aparecem no site, por decisão do Emanuel.
- Idiomas e nível. Vagas no exterior estão no foco.
- Serviços (fase futura): de três a cinco, cada um escrito como o problema que resolve. As áreas do Emanuel sugerem hipóteses como automatizar processos manuais, sites e sistemas web sob medida, integração de IA em fluxos existentes, painéis de dados e protótipos que unem hardware e software. Todas precisam de confirmação.
- Forma de trabalho: etapas da primeira conversa até a entrega e o suporte.
- Preço: mostrar "a partir de", faixa ou "sob consulta".
- Prazo de resposta a contatos. Só publique um prazo que será cumprido.

## 05. Arquitetura da informação

Menu principal: Projetos, Sobre, Currículo e Contato (botão). Serviços entra no menu quando a página existir. O Laboratório entra no menu quando tiver pelo menos três itens. Até lá, aparece no rodapé e na página Sobre.

| Rota | Conteúdo | Nível |
|---|---|---|
| `/` | Home | OBRIGATÓRIO |
| `/projetos` e `/projetos/[slug]` | Lista e estudos de caso | OBRIGATÓRIO |
| `/servicos` | Serviços, forma de trabalho, perguntas frequentes | FUTURO |
| `/sobre` | História, formação, experiência, certificações, fora do código | OBRIGATÓRIO |
| `/curriculo` | Currículo em HTML e link do PDF | OBRIGATÓRIO |
| `/contato` | E-mail, formulário, perfis | OBRIGATÓRIO |
| `/privacidade` | Política de privacidade (LGPD) | OBRIGATÓRIO |
| `/404` | Página de erro útil, com links para Projetos e Contato | OBRIGATÓRIO |
| `/laboratorio` e `/laboratorio/[slug]` | Experimentos e protótipos | DESEJÁVEL |
| `/certificacoes` | Página própria quando houver mais de seis certificações | DESEJÁVEL |
| `/en/...` | Versão em inglês | OBRIGATÓRIO (Emanuel busca vagas no exterior) |
| `/notas` | Artigos e anotações técnicas | FUTURO |

A seção "Extras" da v1 deixa de existir. Estruturação de negócios, soluções para empreendedores e estratégia digital vão para Serviços. Audiovisual, estudos criativos e hobbies vão para o bloco "Fora do código" na página Sobre, ou para o Laboratório quando forem experimentos.

Regra de seção vazia: nenhuma seção vai ao ar com "em breve" ou conteúdo provisório. O site monta cada seção a partir dos arquivos de conteúdo; seção sem conteúdo não aparece no menu nem na página, e aparece sozinha quando o conteúdo chegar.

## 06. Home [OBRIGATÓRIO]

A primeira tela, sem rolar, inclusive em um celular de 360 × 640, mostra:

- Nome, linha descritiva e slogan com tratamento tipográfico e motion exclusivos.
- Disponibilidade (por exemplo, "disponível para vagas e projetos"), se for verdade no momento.
- Dois chamados: "Baixar currículo" e "Ver projetos". O botão de contato fica sempre visível no cabeçalho.
- Ícones com link para GitHub, LinkedIn, LeetCode e e-mail.

Depois da primeira tela, nesta ordem: ficha rápida (formação, áreas, stack principal, cidade, idiomas), três projetos em destaque, prova social quando existir e um chamado final para contato.

A abertura deve ser marcante sem atrasar o conteúdo. O texto aparece no primeiro carregamento, sem tela de loading e sem introdução que precise terminar antes da leitura. A animação de entrada dura no máximo 1,2 s e não bloqueia cliques nem rolagem. O maior elemento da primeira tela (o que mede o LCP) é o título em texto, nunca um canvas.

## 07. Projetos e estudos de caso [OBRIGATÓRIO]

A estrutura fica pronta desde o início: coleção de conteúdo, página de estudo de caso e o modelo em `docs/como-preparar-projetos.md`. Emanuel adiciona os projetos aos poucos, enquanto organiza o GitHub. A meta é ter três estudos de caso antes de divulgar o site. Valem projetos acadêmicos, pessoais, open source ou o próprio portfólio, sempre com o tipo indicado (cliente, acadêmico, pessoal, open source). O primeiro estudo de caso é este site.

Estrutura de cada estudo de caso:

1. Resumo de três linhas no topo, para quem não vai ler o resto: problema, solução, resultado.
2. Contexto e problema.
3. Papel do Emanuel e responsabilidades.
4. Decisões técnicas e o que foi descartado, com motivo.
5. Arquitetura em diagrama SVG (vertical no celular).
6. Tecnologias, com link para a seção de habilidades.
7. Resultado. Use números apenas quando forem verificáveis; sem números, descreva o resultado com honestidade.
8. O que faria diferente hoje.
9. Imagens, vídeo ou demonstração, link publicado e repositório quando público.

Cada estudo de caso tem URL própria, título e descrição próprios e imagem de compartilhamento própria. Projetos sob confidencialidade podem ser descritos sem o nome do cliente e sem telas, mediante autorização. Filtros por área (web, automação, IA, dados, hardware) entram quando houver mais de seis projetos.

## 08. Habilidades [OBRIGATÓRIO]

Agrupe por área: linguagens, front-end, back-end, bancos de dados, hardware e sistemas embarcados, automação, IA, Big Data, cloud e DevOps, APIs e integrações, UI/UX, ferramentas, algoritmos e estruturas de dados.

Cada tecnologia aponta para os projetos em que foi usada, e o visitante confere a habilidade no trabalho feito. Sem barras de porcentagem e sem níveis inventados; quando fizer sentido, separe "uso no dia a dia" de "já usei em projeto". Publique somente habilidades confirmadas por Emanuel.

O bloco de algoritmos e estruturas de dados leva ao perfil do LeetCode (ver seção 14).

Logos e ícones de tecnologias: fontes com licença compatível (por exemplo, Simple Icons ou o kit oficial de cada marca), respeitando as diretrizes de uso de marca. Registre a origem no arquivo de licenças.

## 09. Sobre, formação, experiência e certificações

Página Sobre [OBRIGATÓRIO]: história profissional, formação, interesses, visão de trabalho e como tecnologia e negócios se encontram no que Emanuel faz. Texto humano, sem exagero. Foto profissional.

Formação [OBRIGATÓRIO]: Engenharia da Computação (Centro Universitário Estácio), pós-graduação em IA e Automação (Faculdade de Tecnologia Rocketseat) e pós-graduação em Big Data (Pós Descomplica), com instituição, período e situação. São duas pós-graduações diferentes. Cursos livres (SENAI, Curso em Vídeo) ficam em um grupo separado e menor.

Experiência [OBRIGATÓRIO]: na fase 1, só empresa, cargo e período, de forma direta. Responsabilidades, desafios e resultados entram depois, quando Emanuel liberar. Linha do tempo vertical no celular; no desktop pode ser autoral, desde que a leitura continue simples.

Certificações [DESEJÁVEL]: nome, instituição, data, validade, identificador e link oficial de verificação. Documentos com CPF, RG, data de nascimento ou telefone nunca são publicados como estão; use o link oficial de validação ou uma versão com esses dados cobertos.

Recomendações [DESEJÁVEL]: depoimentos reais de colegas, gestores ou clientes, com nome, cargo e autorização de quem escreveu. Recomendações do LinkedIn podem ser citadas com autorização do autor.

## 10. Serviços [FUTURO]

Fica para depois do lançamento, porque a prioridade é emprego. Quando entrar, segue as regras abaixo.

Para cada serviço: o problema que resolve, o que é entregue, um exemplo com link para projeto e o formato (projeto fechado, mensal ou consultoria).

A página também traz:

- "Como trabalho", em etapas curtas.
- Perguntas frequentes sobre prazo, orçamento, contrato, manutenção e forma de pagamento. As respostas dependem de informações de Emanuel; não invente.
- Chamado para o formulário de contato, com o motivo "Projeto" já selecionado.

O tom é profissional e direto, sem pressão de venda.

## 11. Currículo [OBRIGATÓRIO]

Página em HTML: responsiva, acessível, indexável, com estilo de impressão próprio e sem animações que atrapalhem a leitura. Mostra a data da última atualização.

PDF: download direto pelo nome fixo `Emanuel-Maestre-Curriculo.pdf`, para que o link continue válido quando o arquivo for trocado. O PDF precisa ter texto selecionável (não pode ser imagem), porque sistemas de recrutamento leem o texto. Ele é leve (meta de até 1 MB), tem ordem de leitura simples e não usa barras de nível nas habilidades. O telefone, autorizado por Emanuel, aparece só no PDF e vem de variável de ambiente, nunca do repositório.

Acesso ao currículo: cabeçalho, Home, página Sobre e página de contato. Versão em inglês em HTML e PDF (`Emanuel-Maestre-Resume.pdf`). Não crie currículo fictício. O PDF é gerado a partir da página HTML, com os dados de `docs/perfil-confirmado.md`, para que exista uma única fonte.

## 12. Laboratório [DESEJÁVEL]

Experimentos, protótipos, automações, IA, testes de interface, integrações de hardware e software, estudos. Cada item tem status (protótipo, em andamento, pausado, concluído) e data, para não ser confundido com projeto concluído.

## 13. Contato [OBRIGATÓRIO]

- E-mail visível com botão "copiar". A confirmação "copiado" é anunciada para leitores de tela.
- Formulário curto: nome, e-mail, motivo (vaga, projeto, parceria, outro) e mensagem. Se o motivo for "projeto", aparecem dois campos opcionais: prazo e faixa de orçamento.
- Antispam: campo honeypot, desafio invisível (por exemplo, Cloudflare Turnstile), limite de envios no servidor e validação no servidor, além da validação no navegador.
- Estados: enviando, sucesso (dizendo o que acontece depois e em quanto tempo Emanuel responde) e erro (oferecendo o e-mail como alternativa).
- Aviso de privacidade junto ao botão de envio, com link para `/privacidade`.
- O e-mail do domínio precisa funcionar antes do lançamento: caixa de entrada ou redirecionamento configurado, SPF, DKIM e DMARC no DNS, e teste real de envio e recebimento, para que nenhum contato termine na pasta de spam.
- Sem telefone, WhatsApp ou outros dados pessoais sem autorização.

## 14. Perfis externos: GitHub, LinkedIn e LeetCode

Ícones oficiais com link para os três perfis em: Home, rodapé, página de contato e currículo (HTML e PDF). Links que abrem em nova aba avisam isso no texto acessível. A lista de perfis fica em um arquivo de configuração, para que adicionar outro (Kaggle, por exemplo, se Emanuel usar para IA e dados) seja uma linha.

GitHub:

- Repositórios escolhidos a dedo em arquivo de configuração, em vez de listar tudo.
- Dados buscados durante o build, nunca no navegador. Token, se necessário, só como segredo do CI.
- Atualização por build agendado (por exemplo, diário) e fallback para o último dado salvo se a API falhar.
- Gráfico de contribuições só se a atividade pública ajudar a imagem; caso contrário, fica de fora.
- Nunca divulgar repositórios privados sem autorização.

LinkedIn:

- Links e botão de compartilhamento pela URL oficial de compartilhamento.
- Sem API não autorizada, sem scraping e sem promessa de sincronização automática.

LeetCode:

- Perfil: leetcode.com/u/emanuelmaestre. Ícone e link nos locais acima e no bloco de algoritmos da seção de habilidades.
- Estatísticas (problemas resolvidos por dificuldade) são opcionais e dependem de decisão do Emanuel. O LeetCode não oferece API pública documentada; se os números forem exibidos, busque no build com fallback para um valor mantido em arquivo, ou atualize manualmente. Nunca chame o LeetCode a partir do navegador do visitante.

Duolingo:

- Ícone (Simple Icons) e link para o perfil, ao lado do idioma na seção de habilidades e no currículo.
- O Duolingo não tem API pública oficial. As alternativas não oficiais podem parar de funcionar sem aviso, e sequência de dias e XP do app dizem pouco a um recrutador. O site não mostra atividade do app.
- O que conta é o nível comprovado: com o resultado do Duolingo English Test, o site mostra a nota, a data e o link oficial do resultado. O LinkedIn também aceita exibir a pontuação do Duolingo no perfil.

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

## 19. Responsividade [OBRIGATÓRIO]

Projeto mobile-first. Muitos recrutadores abrem links pelo app do LinkedIn no celular, então a versão de celular é desenhada com o mesmo cuidado do desktop.

Larguras de teste (pixels CSS):

| Largura | Referência |
|---|---|
| 320 | Menor tela suportada e equivalente ao zoom de 400% em 1280 (critério de reflow da WCAG) |
| 360 × 800 | Android comum |
| 390 × 844 e 430 × 932 | iPhones atuais |
| 844 × 390 | Celular deitado |
| 768 × 1024 e 1024 × 768 | Tablet em pé e deitado |
| 1280, 1440 e 1920 | Notebooks e monitores |
| 2560 | Monitor largo: o conteúdo tem largura máxima e o texto não estica |

Layout:

- Pontos de quebra definidos pelo conteúdo, não por aparelho. Componentes como card de projeto e ficha rápida usam container queries para se adaptar ao espaço onde estão.
- Nenhuma rolagem horizontal em qualquer largura a partir de 320 px, inclusive com zoom de 200%.
- Seções de altura total usam `svh` ou `dvh`, nunca `100vh` puro, por causa da barra de endereço do Safari no iPhone.
- Áreas seguras do iPhone (entalhe e barra inferior) tratadas com `env(safe-area-inset-*)` e `viewport-fit=cover`.
- Imagens com `srcset` e `sizes`, AVIF e WebP, largura e altura declaradas. Quando o recorte do desktop não funcionar no celular, use outro recorte.
- Diagramas técnicos e linhas do tempo são redesenhados na vertical para celular, porque, apenas encolhidos, deixam o texto ilegível.
- Tabelas viram listas empilhadas em telas estreitas.
- Menu de celular: botão com `aria-expanded`, foco preso dentro do menu aberto, tecla Esc fecha, rolagem do fundo travada e botão de contato visível dentro do menu.

Toque e entrada:

- Áreas de toque de pelo menos 44 × 44 px. A WCAG 2.2 AA exige 24 × 24; 44 é o tamanho confortável.
- Efeitos de hover e de cursor só em `@media (hover: hover) and (pointer: fine)`. Tudo o que o hover revela tem equivalente por toque e por teclado.
- Campos de formulário com `type`, `inputmode` e `autocomplete` corretos e fonte de pelo menos 16 px, para o Safari do iPhone não aplicar zoom ao focar.
- Botão "copiar e-mail" testado no iPhone e no Android.

Performance no celular:

- Lighthouse em modo mobile (CPU desacelerada e rede 4G simulada) como referência principal.
- Teste em um Android intermediário real sempre que possível.

Navegadores: Safari no iPhone (teste em aparelho real obrigatório antes de publicar), Chrome no Android, Samsung Internet, Chrome, Edge e Firefox no desktop, Safari no macOS. Testes automáticos com Playwright em Chromium, WebKit e Firefox, tirando screenshots nas larguras da tabela.

Critério de aceite de cada página: screenshots em 360, 390, 768, 1024 e 1440 px, nos temas claro e escuro, sem sobreposição, corte de texto ou rolagem horizontal. Menu, formulário, cópia de e-mail e download do currículo testados por toque.

## 20. Acessibilidade [OBRIGATÓRIO]

Meta: WCAG 2.2 AA. HTML semântico, navegação completa por teclado, foco visível, link "pular para o conteúdo", textos alternativos, contraste conforme a seção 16, formulários com rótulos e mensagens de erro associadas aos campos, anúncios de estado com `aria-live`, redução de movimento e leitura testada com leitor de tela (VoiceOver no iPhone e NVDA no Windows).

## 21. SEO, AEO e GEO

SEO: título e descrição próprios por página, URLs amigáveis, HTML semântico, links internos, sitemap XML, robots.txt, URLs canônicas, redirecionamentos e 404 tratados, imagens otimizadas.

Palavras-chave realistas para um portfólio pessoal: o próprio nome, cargo-alvo combinado com cidade ou "remoto" e, se Emanuel atender clientes locais, serviços combinados com a cidade.

AEO e GEO: conteúdo claro e verificável, que responda perguntas diretas (quem é, o que faz, onde atua, como contratar). As perguntas frequentes de Serviços ajudam nisso. Mesmo nome, foto e descrição em LinkedIn, GitHub, LeetCode e site, para mecanismos de busca e de IA reconhecerem a mesma pessoa. Um arquivo `llms.txt` é opcional e barato de manter. Nada de técnicas manipulativas, informação inventada ou promessa de posicionamento.

Dados estruturados em JSON-LD: Person (com `sameAs` apontando para LinkedIn, GitHub e LeetCode), ProfilePage, WebSite, BreadcrumbList, CreativeWork ou SoftwareApplication nos projetos e EducationalOccupationalCredential nas certificações.

Indexação: Google Search Console, Bing Webmaster Tools e IndexNow. As verificações de propriedade do domínio dependem de autorização do Emanuel.

Compartilhamento: Open Graph, cartões do X, imagem de compartilhamento por página (os estudos de caso com imagem própria), favicon e ícones de app.

## 22. Analytics e privacidade

Analytics sem cookies e sem dados pessoais (por exemplo, Cloudflare Web Analytics, Umami ou Plausible), medindo as conversões da seção 01, origem do tráfego e páginas vistas. Assim o site coleta menos dados e não precisa de banner de cookies.

Página `/privacidade` em linguagem simples: quais dados o formulário coleta, para que servem, onde ficam guardados, por quanto tempo, como pedir a exclusão e com quem falar. Conformidade com a LGPD.

## 23. Arquitetura técnica

Stack definida em 17/12/2026, com versões e motivos em `docs/stack.md`. Na etapa de arquitetura, confira as versões de novo.

- Astro 7 com TypeScript 6, gerando site estático. JavaScript só nas partes interativas.
- Vercel como hospedagem (escolha do Emanuel), com uma função serverless para o formulário (Astro Actions, Resend e Cloudflare Turnstile).
- CSS nativo com design tokens; GSAP para motion mais elaborado; WebGL apenas se o conceito aprovado pedir.
- Conteúdo em arquivos versionados (Markdown ou MDX para textos, JSON ou YAML para dados). Adicionar um projeto é criar um arquivo, sem painel administrativo. Currículo em PDF e imagens ficam no repositório, servidos pela CDN da Vercel.
- Sem Supabase na fase 1, porque o site não guarda dados. Ele entra se houver histórico de contatos, painel de conteúdo ou demonstrações no Laboratório que precisem de banco.
- Analytics com Umami Cloud, sem cookies e com eventos de conversão.
- Custo-alvo: zero por mês, além do domínio. Atenção ao uso comercial no plano Hobby da Vercel (ver `docs/stack.md`).
- Repositório no GitHub com integração contínua: build, testes com Playwright e axe, Lighthouse CI com orçamento de performance, deploy automático da branch principal e prévia por pull request.

## 24. Segurança

HTTPS, cabeçalhos de segurança, Content Security Policy, proteção contra XSS, validação de entradas no servidor, antispam, limite de requisições no formulário, segredos apenas em variáveis de ambiente do CI e da hospedagem, auditoria de dependências, menor privilégio e proteção de dados pessoais. Nenhuma credencial em código ou no repositório.

## 25. Informações que Emanuel precisa fornecer

Já confirmados (detalhes em `docs/perfil-confirmado.md`): foco em emprego, inclusive no exterior; formação com datas; experiências com cargos e datas; cidade; telefone só no PDF; usuários do GitHub, LinkedIn e LeetCode. Cargo-alvo e modalidade ficam fora do site por decisão do Emanuel.

Emanuel vai adicionando aos poucos (o site funciona sem eles):

- Projetos, seguindo `docs/como-preparar-projetos.md`. Meta de três antes de divulgar o site.
- Nota do teste de inglês e link do perfil no Duolingo.

Antes do lançamento:

- Foto profissional.
- Certificado de conclusão da pós em Big Data.
- Caixa de entrada ou redirecionamento para contato@emanuelmaestre.com.br.
- Recomendações autorizadas, se houver.
- Acesso ao DNS do domínio para configurar e-mail, hospedagem e verificações.

Depois do lançamento: página de Serviços, desafios e relatórios feitos na Padrão Prático, itens do Laboratório e artigos.

Regra de conteúdo: nada de informação pessoal, qualificação, experiência, métrica ou certificação inventada. Durante o desenvolvimento, conteúdo faltante é marcado como `[PENDENTE]`, e o build de produção falha se encontrar essa marcação em qualquer página.

## 26. Fases

Fase 1, lançamento: tudo em português e inglês. Home, Projetos (estrutura pronta, com os estudos de caso que existirem), Sobre, Currículo, Contato, Privacidade, 404, SEO, dados estruturados, analytics e formulário funcionando.

Fase 2: página de Serviços, Laboratório, página de certificações, integração automatizada com GitHub.

Fase 3: artigos, novos estudos de caso, refinamentos de motion.

## 27. Metodologia e pontos de aprovação

1. Diagnóstico: inventário das ferramentas, MCPs e skills disponíveis, usando só o que for relevante para este projeto. Pedir aprovação antes de instalar, autenticar ou conceder permissões.
2. Estratégia: público, oferta, jornadas e arquitetura da informação, mais o questionário da seção 25. Aprovação 1.
3. Direção criativa: três conceitos como protótipos navegáveis (seção 15). Aprovação 2.
4. Design system: cores, tipografia, espaçamento, componentes, ícones e tokens de motion. Aprovação 3.
5. Wireframes responsivos de todas as páginas da Fase 1.
6. Arquitetura técnica: stack, integrações, hospedagem e modelo de conteúdo.
7. Desenvolvimento página por página, cada uma passando pelo critério de aceite da seção 19.
8. Integrações: GitHub, LinkedIn, LeetCode, formulário, e-mail, analytics e indexação, conforme autorizações.
9. Auditoria: funcionamento, segurança, acessibilidade, responsividade, performance e SEO.
10. Refinamento.
11. Publicação: domínio, hospedagem, deploy e indexação. Aprovação 4.

## 28. Metas de qualidade

Lighthouse 95 ou mais em performance, acessibilidade, boas práticas e SEO, no modo mobile, com as condições de teste documentadas. Core Web Vitals: LCP até 2,5 s, INP até 200 ms e CLS até 0,1, acompanhados no percentil 75 de usuários reais quando houver volume. Nenhum erro no console. Nunca sacrificar acessibilidade, funcionalidade ou identidade por pontuação.

## 29. Auditoria final e entregáveis

Verificar originalidade, consistência da marca, motion, links (incluindo GitHub, LinkedIn e LeetCode), formulário, recebimento do e-mail, download do currículo, responsividade nas larguras da seção 19, navegadores, acessibilidade, segurança, performance, SEO, dados estruturados, indexação e custos. Apresentar evidências dos testes, problemas encontrados, correções e limitações restantes. Nenhum recurso é declarado funcional sem ter sido testado.

Entregáveis:

- Código-fonte organizado e site publicado.
- Design system e documentação de motion.
- Documentação técnica e de arquitetura.
- Guia de atualização (como adicionar projeto, certificação, item do Laboratório e trocar o currículo).
- Inventário de dependências, MCPs usados e registro de licenças de fontes, ícones e imagens.
- Relatórios de segurança, performance, acessibilidade, SEO e testes, com screenshots responsivos.
- Estimativa de custos, lista de pendências e instruções de publicação e manutenção.

## 30. Escrita

Todos os textos do site em português do Brasil natural, sem clichês de texto gerado por IA, sem linguagem de vendas e sem exagero. Frases curtas nas áreas que recrutadores leem rápido (Home, ficha rápida, currículo).

## 31. Diretriz final

O site não deve parecer mais um portfólio da internet. Ele mostra, na prática, que Emanuel une engenharia, design e resolução de problemas, e deixa claro em poucos segundos como contratá-lo.

Comece pela Etapa 01: apresente o diagnóstico e o planejamento estratégico, com as perguntas da seção 25, antes de consolidar a direção criativa e iniciar o desenvolvimento.

Emanuel Maestre
Seu problema, meu código.

---

## Registro de mudanças da v1 para a v2

- Objetivo reorganizado em torno da contratação, com duas portas (vaga e projeto) e conversões medidas.
- Nova seção de público e jornadas, e nova seção de oferta e posicionamento.
- Nova página de Serviços; a seção "Extras" foi distribuída entre Serviços e Sobre.
- Linha descritiva obrigatória junto ao slogan.
- Prioridades (OBRIGATÓRIO, DESEJÁVEL, FUTURO), fases de lançamento e ordem para resolver conflitos.
- Regra de seção vazia e marcação `[PENDENTE]` que bloqueia o build.
- LeetCode incluído como perfil externo, com ícone e link, e estatísticas opcionais.
- Responsividade transformada em seção completa, com larguras de teste e critério de aceite.
- Contraste da paleta medido, com regras de uso por tema.
- Orçamento e regras de motion para não competir com performance.
- Contato com e-mail do domínio testado (SPF, DKIM, DMARC), formulário qualificado e página de privacidade.
- Analytics sem cookies.
- Três conceitos apresentados como protótipos navegáveis em desktop e celular.
- Documento dividido em `CLAUDE.md` e `docs/` dentro do repositório.
