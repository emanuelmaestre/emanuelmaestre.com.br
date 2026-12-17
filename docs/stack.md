# Stack do site

Versões consultadas no registro do npm e em nodejs.org em 17/12/2026. O Astro e o adapter da Vercel tiveram versão nova em 15/12/2026, então confira de novo antes de instalar.

Resumo: site estático em Astro, hospedado na Vercel, com uma única função serverless para o formulário de contato. Na fase 1 não há banco de dados.

## Base

| Peça | Versão | Para quê |
|---|---|---|
| Node.js | 26.15.1 (LTS "Lithium") | Desenvolvimento e build. É a versão padrão das funções da Vercel. O Astro aceita versões pares a partir da 22.23.4, então a 24.x LTS também funciona |
| pnpm | 12.29.0 | Gerenciador de pacotes |
| Astro | 7.5.2 | Framework. Gera HTML estático e envia JavaScript só para as partes interativas |
| TypeScript | 6.0.3 | Tipagem. A 7.0.2 já saiu, mas o `@astrojs/check` 0.9.12 aceita apenas TypeScript 5 ou 6 |
| @astrojs/check | 0.9.12 | Verificação de tipos dos componentes `.astro` |
| @astrojs/vercel | 12.0.2 | Faz a rota do formulário rodar como função na Vercel; as demais páginas são pré-renderizadas |
| @astrojs/sitemap | 3.7.8 | Gera o `sitemap.xml` |
| sharp | 0.35.6 | Otimiza imagens no build (AVIF, WebP, vários tamanhos) |
| Zod 4 | já vem com o Astro | Valida o conteúdo das coleções e os dados do formulário |

## Interface e motion

| Peça | Versão | Para quê |
|---|---|---|
| CSS nativo | sem pacote | Design tokens em custom properties, `@layer`, container queries e `clamp()`, com estilos isolados por componente |
| JavaScript e TypeScript | sem pacote | Menu, copiar e-mail, troca de tema e demais interações |
| View Transitions | já vem com o Astro | Transições entre páginas |
| GSAP | 3.15.1 | Linhas do tempo, SVG e animações ligadas à rolagem, carregada só nas páginas que precisarem. Licença padrão gratuita: https://gsap.com/standard-license |
| three | 0.187.0 | Entra apenas se o conceito visual aprovado pedir WebGL |
| simple-icons | 16.41.0 | Ícones de GitHub, LeetCode e tecnologias. O LinkedIn não está no Simple Icons; o ícone dele vem do kit oficial de marca do LinkedIn |

## Formulário de contato

| Peça | Versão | Para quê |
|---|---|---|
| Astro Actions | já vem com o Astro | Recebe e valida o envio no servidor |
| Resend | SDK 6.48.0 | Entrega a mensagem no e-mail do Emanuel. O plano gratuito cobre 3.000 e-mails por mês e 100 por dia |
| Cloudflare Turnstile | serviço | Antispam invisível, somado a um campo honeypot |

## Medição

| Peça | Versão | Para quê |
|---|---|---|
| Umami Cloud, plano Hobby | serviço | Analytics sem cookies, com eventos personalizados (download do currículo, cliques nos perfis, envio do formulário). Gratuito até 100 mil eventos por mês |

O Vercel Web Analytics ficou de fora porque, no plano Hobby, não registra eventos personalizados, e são eles que medem as conversões.

## Qualidade

| Peça | Versão | Para quê |
|---|---|---|
| @playwright/test | 1.66.0 | Testes de ponta a ponta e screenshots nas larguras da seção 19, em Chromium, WebKit e Firefox |
| @axe-core/playwright | 4.14.1 | Testes automáticos de acessibilidade |
| @lhci/cli | 0.17.0 | Lighthouse no CI, com orçamento de performance |
| Vitest | 5.1.2 | Testes da validação do formulário e de funções utilitárias |
| Prettier e prettier-plugin-astro | 3.10.3 e 1.1.2 | Formatação |
| GitHub Actions | serviço | Integração contínua |

## Hospedagem, arquivos e domínio

- A Vercel faz deploy automático da branch principal e gera uma prévia para cada pull request.
- Currículo em PDF, imagens e ícones ficam no próprio repositório. As imagens passam pelo sharp no build, o PDF fica em `public/`, e a Vercel entrega tudo pela CDN. Não é preciso armazenamento externo.
- O domínio emanuelmaestre.com.br aponta para a Vercel pelo DNS.
- A Vercel não hospeda e-mail. O endereço contato@emanuelmaestre.com.br precisa de uma caixa de entrada ou de um redirecionamento (provedor a decidir), dos registros SPF, DKIM e DMARC e dos registros que o Resend pede para enviar pelo domínio.

## Supabase

Fica fora da fase 1. O site não guarda nada: o conteúdo mora em arquivos, as mensagens chegam por e-mail e as métricas ficam no Umami. Um banco agora só acrescentaria dependência e chaves para proteger.

Ele passa a fazer sentido se surgir uma destas necessidades:

- Guardar uma cópia de cada mensagem do formulário, como histórico de contatos.
- Limitar envios por IP de forma persistente, caso o Turnstile não segure o spam.
- Editar conteúdo por um painel, sem mexer em código.
- Demonstrações no Laboratório que precisem de banco, login ou busca vetorial (pgvector), como um agente de IA com RAG. Nesse caso o Supabase vira vitrine do que Emanuel aprendeu na pós de IA e Automação.

## Ponto de atenção: plano Hobby da Vercel

Os termos da Vercel restringem o plano Hobby a uso pessoal e não comercial. Como o foco é emprego e a página de Serviços ficou para o futuro, o site é um portfólio pessoal, que se encaixa no Hobby. Se a página de Serviços entrar, vale confirmar com o suporte da Vercel ou passar para o plano Pro.

## O que ficou de fora

- Tailwind CSS 4.3.5: o design system autoral fica mais limpo em CSS nativo com tokens. Pode voltar se Emanuel preferir.
- Motion 15.0.3: cumpre o mesmo papel da GSAP, e usar as duas seria dependência repetida.
- Next.js: o site só precisa de servidor para o formulário.
- TypeScript 7: aguardando suporte do `@astrojs/check`.

## Fontes

- Requisitos do Astro e adapter da Vercel: documentação oficial do Astro (docs.astro.build).
- Versões do Node.js nas funções da Vercel: https://vercel.com/docs/functions/runtimes/node-js/node-js-versions
- Uso permitido no plano Hobby: https://vercel.com/docs/limits/fair-use-guidelines e https://vercel.com/terms
- Eventos personalizados no Vercel Web Analytics: https://vercel.com/docs/analytics/custom-events
- Plano gratuito do Umami Cloud: https://umami.is/docs/cloud/faq
- Limites do Resend: https://resend.com/pricing e https://resend.com/docs/knowledge-base/account-quotas-and-limits
