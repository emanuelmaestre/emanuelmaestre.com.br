# Requisitos técnicos

As seções mantêm a numeração do prompt mestre v2, então "seção 19" em qualquer arquivo continua apontando para o mesmo conteúdo. O mapa completo está no `CLAUDE.md`.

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
- Links de contato testados no iPhone, no Android, no Windows e no macOS: o WhatsApp abre a conversa e o e-mail abre o app padrão, com as opções na web quando nenhum app abre.
- Botão "copiar e-mail" testado no iPhone e no Android.

Performance no celular:

- Lighthouse em modo mobile (CPU desacelerada e rede 4G simulada) como referência principal.
- Teste em um Android intermediário real sempre que possível.

Navegadores: Safari no iPhone (teste em aparelho real obrigatório antes de publicar), Chrome no Android, Samsung Internet, Chrome, Edge e Firefox no desktop, Safari no macOS. Testes automáticos com Playwright em Chromium, WebKit e Firefox, tirando screenshots nas larguras da tabela.

Critério de aceite de cada página: screenshots em 360, 390, 768, 1024 e 1440 px, nos temas claro e escuro, sem sobreposição, corte de texto ou rolagem horizontal. Menu, botões de WhatsApp e e-mail, cópia de e-mail e download do currículo testados por toque.

## 20. Acessibilidade [OBRIGATÓRIO]

Meta: WCAG 2.2 AA. HTML semântico, navegação completa por teclado, foco visível, link "pular para o conteúdo", textos alternativos, contraste conforme a seção 16, botões com nome acessível que diga o destino (WhatsApp, e-mail), anúncios de estado com `aria-live`, redução de movimento e leitura testada com leitor de tela (VoiceOver no iPhone e NVDA no Windows).

## 21. SEO, AEO e GEO

SEO: título e descrição próprios por página, URLs amigáveis, HTML semântico, links internos, sitemap XML, robots.txt, URLs canônicas, redirecionamentos e 404 tratados, imagens otimizadas.

Palavras-chave realistas para um portfólio pessoal: o próprio nome, cargo-alvo combinado com cidade ou "remoto" e, se Emanuel atender clientes locais, serviços combinados com a cidade.

AEO e GEO: conteúdo claro e verificável, que responda perguntas diretas (quem é, o que faz, onde atua, como contratar). As perguntas frequentes de Serviços ajudam nisso. Mesmo nome, foto e descrição em LinkedIn, GitHub, LeetCode e site, para mecanismos de busca e de IA reconhecerem a mesma pessoa. Um arquivo `llms.txt` é opcional e barato de manter. Nada de técnicas manipulativas, informação inventada ou promessa de posicionamento.

Dados estruturados em JSON-LD: Person (com `sameAs` apontando para LinkedIn, GitHub e LeetCode), ProfilePage, WebSite, BreadcrumbList, CreativeWork ou SoftwareApplication nos projetos e EducationalOccupationalCredential nas certificações.

Indexação: Google Search Console, Bing Webmaster Tools e IndexNow. As verificações de propriedade do domínio dependem de autorização do Emanuel.

Compartilhamento: Open Graph, cartões do X, uma imagem de compartilhamento por idioma, favicon e ícones de app.

## 22. Analytics e privacidade

Analytics sem cookies e sem dados pessoais (por exemplo, Cloudflare Web Analytics, Umami ou Plausible), medindo as conversões da seção 01, origem do tráfego e páginas vistas. Assim o site coleta menos dados e não precisa de banner de cookies.

Página `/privacidade` em linguagem simples: o site não tem formulário nem pede dados pessoais, o analytics não usa cookies, e a conversa por WhatsApp ou e-mail segue nos termos desses serviços. Diz também com quem falar. Conformidade com a LGPD.

## 23. Arquitetura técnica

Stack definida em 17/12/2026, com versões e motivos em `docs/stack.md`. Na etapa de arquitetura, confira as versões de novo.

- Astro 7 com TypeScript 6, gerando site estático. JavaScript só nas partes interativas.
- Vercel como hospedagem (escolha do Emanuel), servindo o site estático pela CDN. Não há função de servidor.
- CSS nativo com design tokens e scripts pequenos para a onda, o menu e o contato. GSAP e WebGL ficam fora enquanto nenhuma animação pedir (ver `docs/arquitetura.md`).
- Conteúdo em arquivos versionados (Markdown ou MDX para textos, JSON ou YAML para dados). Adicionar um projeto é criar um arquivo, sem painel administrativo. Currículo em PDF e imagens ficam no repositório, servidos pela CDN da Vercel.
- Sem Supabase na fase 1, porque o site não guarda dados. Ele entra se houver painel de conteúdo ou demonstrações no Laboratório que precisem de banco.
- Analytics com Umami Cloud, sem cookies e com eventos de conversão.
- Custo-alvo: zero por mês, além do domínio. Atenção ao uso comercial no plano Hobby da Vercel (ver `docs/stack.md`).
- Repositório no GitHub com integração contínua: build, testes com Playwright e axe, Lighthouse CI com orçamento de performance, deploy automático da branch principal e prévia por pull request.

## 24. Segurança

HTTPS, cabeçalhos de segurança, Content Security Policy, proteção contra XSS, segredos apenas em variáveis de ambiente do CI e da hospedagem, auditoria de dependências, menor privilégio e proteção de dados pessoais. Nenhuma credencial em código ou no repositório. O número do WhatsApp fica visível no link publicado; ele entra pelo build, nunca pelo repositório.

## 28. Metas de qualidade

Lighthouse 95 ou mais em performance, acessibilidade, boas práticas e SEO, no modo mobile, com as condições de teste documentadas. Core Web Vitals: LCP até 2,5 s, INP até 200 ms e CLS até 0,1, acompanhados no percentil 75 de usuários reais quando houver volume. Nenhum erro no console. Nunca sacrificar acessibilidade, funcionalidade ou identidade por pontuação.
