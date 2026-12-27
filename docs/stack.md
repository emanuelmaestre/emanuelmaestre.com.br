# Stack do site

Versões consultadas no registro do npm e em nodejs.org em 17/12/2026 e conferidas de novo na Etapa 06, no mesmo dia, sem mudança. Em 18/12/2026, antes de instalar, a única mudança era o @playwright/test, que foi para 1.66.1.

Instalados em 18/12/2026 (Etapa 07): astro 7.5.2, @astrojs/sitemap 3.7.8, sharp 0.35.6, typescript 6.0.3, @astrojs/check 0.9.12 e vitest 5.1.2, com o pnpm 12.23.0 que já estava no computador. No deploy, o GitHub Actions usa a Vercel CLI 69.5.0. No mesmo dia entraram @playwright/test 1.66.1 e @axe-core/playwright 4.14.1. Localmente, os PDFs e os testes usam o Edge que já vem no Windows, para não baixar outro navegador; no GitHub Actions, o Chromium do Playwright. A arquitetura está em `docs/arquitetura.md`.

Resumo: site estático em Astro, hospedado na Vercel, sem servidor e sem banco de dados. O contato é pelo WhatsApp e por e-mail, com links diretos.

## Base

| Peça | Versão | Para quê |
|---|---|---|
| Node.js | 26.15.1 (LTS "Lithium") | Desenvolvimento e build. É a versão padrão da Vercel. O Astro aceita versões pares a partir da 22.23.4, então a 24.x LTS também funciona |
| pnpm | 12.29.0 | Gerenciador de pacotes |
| Astro | 7.5.2 | Framework. Gera HTML estático e envia JavaScript só para as partes interativas |
| TypeScript | 6.0.3 | Tipagem. A 7.1.2 saiu em 17/12/2026, mas o `@astrojs/check` 0.9.12 aceita apenas TypeScript 5 ou 6 |
| @astrojs/check | 0.9.12 | Verificação de tipos dos componentes `.astro` |
| @astrojs/sitemap | 3.7.8 | Gera o `sitemap.xml` |
| sharp | 0.35.6 | Otimiza imagens no build (AVIF, WebP, vários tamanhos) |
| Zod 4 | já vem com o Astro | Valida o conteúdo das coleções (projetos, perfil, currículo) |

## Interface e motion

| Peça | Versão | Para quê |
|---|---|---|
| CSS nativo | sem pacote | Design tokens em custom properties, `@layer`, container queries e `clamp()`, com estilos isolados por componente |
| JavaScript e TypeScript | sem pacote | Menu, copiar e-mail, troca de tema e demais interações |
| View Transitions | já vem com o Astro | Transições entre páginas |
| API de fontes do Astro | já vem com o Astro | Baixa Cal Sans (OFL, a fonte de títulos do cal.com), Geist e Geist Mono no build, serve do próprio domínio e gera fontes de reserva com métricas ajustadas |
| motion | 15.0.3 | Molas do card de Contribuições e dos casos da Carreira (pedido do Emanuel). Conferida no npm e instalada em 26/12/2026. Entram só `spring` e `springValue`, baixados quando o card se aproxima da tela |
| three | 0.187.0 | Entra apenas se o conceito visual aprovado pedir WebGL |
| simple-icons | 16.41.0 | Ícones de GitHub, LeetCode, Duolingo, WhatsApp e tecnologias. O LinkedIn não está no Simple Icons; o ícone dele vem do kit oficial de marca do LinkedIn |

## Contato

Sem formulário, por decisão de Emanuel. Não há servidor, chave de API nem antispam para manter.

| Peça | Como | Para quê |
|---|---|---|
| WhatsApp | link `https://wa.me/<número>?text=<mensagem>` | Canal principal. Abre a conversa com a mensagem pronta: no celular, no app; no computador, no WhatsApp instalado ou no WhatsApp Web. O número vem da variável `TELEFONE_CONTATO` no build |
| E-mail | link `mailto:` | Abre o app de e-mail padrão do aparelho. Se nenhum app abrir, a página oferece Gmail e Outlook na web e o botão de copiar o endereço |

## Medição

| Peça | Versão | Para quê |
|---|---|---|
| Umami Cloud, plano Hobby | serviço | Analytics sem cookies, com eventos personalizados (download do currículo, cliques nos perfis, no WhatsApp e no e-mail). Gratuito até 100 mil eventos por mês |

O Vercel Web Analytics ficou de fora porque, no plano Hobby, não registra eventos personalizados, e são eles que medem as conversões.

## Qualidade

| Peça | Versão | Para quê |
|---|---|---|
| @playwright/test | 1.66.1 | Testes de ponta a ponta e screenshots nas larguras da seção 19, em Chromium, WebKit e Firefox |
| @axe-core/playwright | 4.14.1 | Testes automáticos de acessibilidade |
| @lhci/cli | 0.17.0 | Lighthouse no CI, com orçamento de performance |
| Vitest | 5.1.2 | Testes de funções utilitárias, como a montagem dos links de contato e a checagem de `[PENDENTE]` no build |
| Prettier e prettier-plugin-astro | 3.10.3 e 1.1.2 | Formatação |
| GitHub Actions | serviço | Integração contínua |

## Hospedagem, arquivos e domínio

- A Vercel faz deploy automático da branch principal e gera uma prévia para cada pull request.
- Currículo em PDF, imagens e ícones ficam no próprio repositório. As imagens passam pelo sharp no build, o PDF fica em `public/`, e a Vercel entrega tudo pela CDN. Não é preciso armazenamento externo.
- O domínio emanuelmaestre.com.br aponta para a Vercel pelo DNS.
- A Vercel não hospeda e-mail. O endereço contato@emanuelmaestre.com.br precisa de uma caixa de entrada ou de um redirecionamento (provedor a decidir) e dos registros SPF, DKIM e DMARC.

## Supabase

Fica fora da fase 1. O site não guarda nada: o conteúdo mora em arquivos, o contato vai direto para o WhatsApp e o e-mail, e as métricas ficam no Umami. Um banco agora só acrescentaria dependência e chaves para proteger.

Ele passa a fazer sentido se surgir uma destas necessidades:

- Editar conteúdo por um painel, sem mexer em código.
- Demonstrações no Laboratório que precisem de banco, login ou busca vetorial (pgvector), como um agente de IA com RAG. Nesse caso o Supabase vira vitrine do que Emanuel aprendeu na pós de IA e Automação.

## Ponto de atenção: plano Hobby da Vercel

Os termos da Vercel restringem o plano Hobby a uso pessoal e não comercial. Como o foco é emprego e a página de Serviços ficou para o futuro, o site é um portfólio pessoal, que se encaixa no Hobby. Se a página de Serviços entrar, vale confirmar com o suporte da Vercel ou passar para o plano Pro.

## O que ficou de fora

- Tailwind CSS 4.3.5: o design system autoral fica mais limpo em CSS nativo com tokens. Pode voltar se Emanuel preferir.
- GSAP 3.15.1 (proposta da Etapa 06): nos wireframes, toda a animação coube em CSS e num canvas pequeno. Volta se alguma animação futura precisar.
- Next.js: o site não precisa de servidor.
- @astrojs/vercel 12.0.2: sem formulário, o site não tem rota de servidor, e a documentação do Astro diz que site estático vai para a Vercel sem adaptador. Volta se o site usar rotas sob demanda ou a otimização de imagens da Vercel.
- Astro Actions, Resend e Cloudflare Turnstile: só serviam ao formulário, que saiu.
- TypeScript 7: aguardando suporte do `@astrojs/check`.

## Fontes

- Requisitos do Astro e deploy de site estático na Vercel: https://docs.astro.build/en/guides/deploy/vercel/
- Versões do Node.js nas funções da Vercel: https://vercel.com/docs/functions/runtimes/node-js/node-js-versions
- Uso permitido no plano Hobby: https://vercel.com/docs/limits/fair-use-guidelines e https://vercel.com/terms
- Eventos personalizados no Vercel Web Analytics: https://vercel.com/docs/analytics/custom-events
- Plano gratuito do Umami Cloud: https://umami.is/docs/cloud/faq
- Link do WhatsApp (click to chat): https://faq.whatsapp.com/5913398998672934/
