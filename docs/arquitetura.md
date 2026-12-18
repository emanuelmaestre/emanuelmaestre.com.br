# Etapa 06: arquitetura técnica

Proposta em 17/12/2026 e aprovada por Emanuel em 18/12/2026. Versões conferidas no npm no mesmo dia (ver `docs/stack.md`). Documentação do Astro consultada pela versão atual publicada em docs.astro.build.

## Ajustes feitos no desenvolvimento (18/12/2026)

- Os dados do perfil ficaram em `src/content/perfil/`, um YAML por seção (formação, experiência, cursos, certificados, idiomas, habilidades), em vez de um `perfil.yaml` só. Cada arquivo vira uma coleção com esquema próprio, o que deixa a validação mais simples.
- A transição entre páginas usa a View Transition nativa do navegador, só com CSS. O roteador do Astro exigiria reiniciar os scripts a cada troca de página.
- O CSS do design system e dos wireframes virou `src/estilos/base.css`, global. Os componentes Astro usam essas classes.
- "Produção" é o build com `SITE_PRODUCAO=1`. Só ele falha com `[PENDENTE]`; o deploy da branch principal vai ligar essa variável.
- Sem estudo de caso, por pedido do Emanuel: não há página por projeto. O cartão leva ao site publicado ou ao repositório. As rotas `/projetos/[slug]`, o componente do caminho do sinal e o JSON-LD de projeto saíram.
- Sem `TELEFONE_CONTATO`, o botão do WhatsApp fica inativo e mostra `[PENDENTE: TELEFONE_CONTATO]`, então o site de produção não sai sem o número.

- Os PDFs saem em uma página A4 cada, com um estilo de impressão compacto. `pnpm build` gera o site e, em seguida, os PDFs (`ferramentas/gerar-pdf.ts`, que serve a pasta `dist` num servidor local mínimo).
- As imagens de compartilhamento (`public/og-pt.png` e `public/og-en.png`) são geradas uma vez por `pnpm og` e ficam no repositório, porque não têm dado sensível.
- O CI (`.github/workflows/ci.yml`) roda tipos, testes de unidade, build com PDFs e os testes no navegador. O deploy entra na Etapa 08.

## Resumo

Site estático em Astro 7. Todo o conteúdo mora em arquivos do repositório. O build gera HTML, CSS e um pouco de JavaScript, mais os dois PDFs do currículo. A Vercel só entrega os arquivos pela CDN: não há servidor, banco de dados nem formulário.

```
arquivos do repositório  →  build (Astro + TypeScript)  →  checagens  →  PDFs  →  Vercel (CDN)
 Markdown, YAML, CSS        páginas PT e EN                [PENDENTE],    Playwright   site estático
                            sitemap, JSON-LD                testes, axe,   imprime o
                                                            Lighthouse     currículo
```

## Estrutura de pastas

```
src/
  pages/                    rotas em português, na raiz
    index.astro
    projetos/index.astro
    sobre.astro  curriculo.astro  contato.astro  privacidade.astro  404.astro
    en/                     rotas em inglês
      index.astro
      projects/index.astro
      about.astro  resume.astro  contact.astro  privacy.astro
  layouts/Base.astro        <html>, <head>, cabeçalho, menu, rodapé
  components/               Cabecalho, MenuMovel, Rodape, Seo, Onda,                             CartaoProjeto, Leituras, LinhaTempo, Contato, Perfis,
                            Icone, BotaoTema, SeletorIdioma
  content/
    projetos/pt/<slug>.md
    projetos/en/<slug>.md
    perfil.yaml             formação, experiência, cursos, certificados, idiomas, habilidades
  content.config.ts         esquemas das coleções (Zod)
  i18n/
    textos.ts               textos de interface em PT e EN
    rotas.ts                mapa de rotas PT ↔ EN, usado pelo seletor de idioma e pelo hreflang
  estilos/
    tokens.css              copiado de prototipos/design-system/tokens.css
    base.css                base e componentes globais
  scripts/                  TypeScript que vai ao navegador
    tema.ts  cabecalho.ts  menu.ts  onda.ts  contato.ts
integracoes/
  checar-pendente.ts        falha o build de produção se achar [PENDENTE]
ferramentas/
  gerar-pdf.ts              imprime /curriculo/ e /en/resume/ em PDF
testes/
  unidade/                  Vitest
  e2e/                      Playwright e axe
public/
  favicon.svg  og-pt.png  og-en.png  robots.txt  llms.txt
```

Os nomes de pastas e componentes ficam em português, como nos protótipos. O código das funções também.

## Rotas e idiomas

- i18n do Astro com `locales: ["pt-br", "en"]`, `defaultLocale: "pt-br"` e `prefixDefaultLocale: false`: português na raiz, inglês em `/en/`.
- As rotas em inglês têm nomes próprios (`/en/about/`, `/en/resume/`). O Astro não traduz nomes de rota, então `src/i18n/rotas.ts` guarda o par de cada página. Um teste confere que toda rota tem o par no outro idioma.
- O seletor PT/EN leva para a mesma página no outro idioma, nunca para a Home.
- Nada de redirecionar pelo idioma do navegador. A pessoa escolhe.
- Cada página tem `hreflang` para `pt-BR`, `en` e `x-default` (português).

## Modelo de conteúdo

Coleção `projetos`, com o loader `glob` lendo `src/content/projetos/**/*.md`. O campo de idioma vem da pasta (`pt` ou `en`), e o slug do arquivo é o mesmo nos dois idiomas. Os campos seguem o modelo de `docs/como-preparar-projetos.md`:

| Campo | Tipo | Observação |
|---|---|---|
| titulo | texto | |
| tipo | `academico`, `pessoal`, `open-source` ou `cliente` | |
| ano | texto | |
| resumo | texto | uma linha |
| tecnologias | lista de textos | o cartão mostra as cinco primeiras |
| links | repositorio, site, video | o cartão leva ao site ou, sem site, ao repositório |
| destaque | sim ou não | aparece na Home, até três |
| ordem | número | ordem nas listas |
| rascunho | sim ou não | `true` não publica |

Coleção `perfil`, com o loader `file` lendo `src/content/perfil.yaml`. É a fonte única de formação, experiência, cursos, certificados, idiomas e habilidades. O Sobre, o Currículo, os PDFs e o JSON-LD leem dela, então uma data corrigida muda em todos os lugares. Cada texto visível tem a versão `pt` e `en`.

Os textos de interface (menu, botões, avisos) ficam em `src/i18n/textos.ts`, com tipagem que obriga as duas línguas a terem as mesmas chaves.

## Checagem de [PENDENTE]

Uma integração própria usa o gancho `astro:build:done` para ler o HTML gerado e procurar `[PENDENTE`. Em produção, o build falha e lista as páginas e os trechos. Em prévias e no ambiente local, o build passa e o marcador aparece na página, como nos wireframes. A mesma checagem roda nos PDFs.

## Variáveis de ambiente

Declaradas no `env.schema` do Astro, que valida tipo e presença no build:

| Variável | Contexto | Uso |
|---|---|---|
| `TELEFONE_CONTATO` | servidor, secreta | Número do WhatsApp, só no formato internacional com dígitos. Vai para o link `https://wa.me/` e para o PDF. Opcional fora de produção; em produção o build falha sem ela |
| `PUBLIC_UMAMI_ID` | cliente, pública | ID do site no Umami. Sem ela, o script de analytics não entra |

O número nunca aparece escrito numa página: só dentro do `href` do botão do WhatsApp. Um teste confere isso no HTML gerado.

## Currículo em PDF

O PDF tem o telefone escrito, então ele não pode ficar no repositório. Ele é gerado no build:

1. O Astro gera `/curriculo/` e `/en/resume/`.
2. `ferramentas/gerar-pdf.ts` abre essas páginas no Chromium do Playwright, acrescenta o telefone a partir de `TELEFONE_CONTATO` e imprime com o estilo de impressão já testado nos wireframes.
3. Os arquivos `Emanuel-Maestre-Curriculo.pdf` e `Emanuel-Maestre-Resume.pdf` vão para a pasta final do build.

Como o build da Vercel não traz o Chromium, proponho que o build e o deploy rodem no GitHub Actions: o Actions instala tudo, roda os testes, gera os PDFs e envia o resultado pronto à Vercel com `vercel deploy --prebuilt`. O telefone e o token da Vercel ficam nos segredos do GitHub. Os detalhes desse envio serão conferidos na documentação da Vercel na Etapa 08, antes de configurar.

A alternativa, se preferir não usar o Actions para o deploy, é gerar o PDF com uma biblioteca em JavaScript dentro do build da Vercel. Ela exige um segundo layout só para o PDF, que precisa ser mantido igual à página.

## Interface e JavaScript

- Componentes `.astro` com CSS próprio. Os tokens e a base vêm do design system aprovado, sem Tailwind.
- JavaScript só onde há interação, cada parte num script pequeno: tema (inline no `<head>`, antes da primeira pintura), menu, onda, caminho do sinal e contato. Juntos ficam bem abaixo do orçamento de 100 KB.
- A GSAP sai da stack. Nos wireframes, toda a animação coube em CSS e num canvas de poucas linhas. Ela volta se alguma animação futura precisar.
- View Transitions do Astro entre páginas, desligadas com movimento reduzido.

## Fontes

API de fontes do Astro (`fonts` no `astro.config.mjs` e o componente `<Font />`), com o provedor do Google. Ela baixa os arquivos no build, serve tudo do próprio domínio e gera fontes de reserva com métricas ajustadas, o que evita o texto pular de lugar ao carregar.

| Família | Pesos | Pré-carregar |
|---|---|---|
| Anton | 400 | sim |
| Geist | 400, 500, 600 | só o 400 |
| Geist Mono | 400, 500 | não |

Subconjunto `latin`, que cobre os acentos do português.

## SEO e compartilhamento

- Componente `Seo` em toda página: título, descrição, canônica, `hreflang`, Open Graph e cartão do X.
- JSON-LD: `Person` com `sameAs` para LinkedIn, GitHub e LeetCode; `WebSite`; `ProfilePage` no Sobre; `EducationalOccupationalCredential` nos certificados com link de validação.
- `@astrojs/sitemap` com os dois idiomas; `robots.txt`; `llms.txt` curto.
- Imagens de compartilhamento: uma por idioma na fase 1, feitas à mão no estilo do Sinal.

## Analytics

Umami Cloud, carregado com `defer` e só em produção. Os eventos usam o atributo `data-umami-event` nos próprios links:

| Evento | Onde |
|---|---|
| `baixar-curriculo` (com idioma) | botões de PDF |
| `abrir-whatsapp` | botões do WhatsApp |
| `abrir-email` | botões de e-mail e copiar |
| `abrir-perfil` (com rede) | GitHub, LinkedIn, LeetCode |
| `abrir-projeto` (com slug) | cartões de projeto |

## Segurança

- Cabeçalhos no `vercel.json`: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy`.
- A CSP libera só o próprio domínio e o Umami. O script inline do tema entra por hash. Se o Astro já gerar a CSP com hashes sozinho, uso o recurso dele em vez de manter o hash à mão (a conferir no desenvolvimento).
- Links externos com `rel="noopener"`.
- Dependências conferidas com `pnpm audit` no CI e com o Dependabot do GitHub.

## Testes e integração contínua

| Ferramenta | O que testa |
|---|---|
| Vitest | montagem do link do WhatsApp e do `mailto:`, mapa de rotas PT ↔ EN completo, checagem de `[PENDENTE]`, esquemas do conteúdo |
| Playwright | cada página em 360, 768 e 1440 px nos dois temas: sem rolagem horizontal, alvos de 44 px, menu, tema, seletor de idioma, links de contato, impressão do currículo, telefone fora do texto das páginas |
| @axe-core/playwright | acessibilidade de todas as páginas nos dois temas |
| Lighthouse CI | modo mobile, meta de 95 em performance, acessibilidade, boas práticas e SEO |

O GitHub Actions roda tudo em cada pull request e na branch principal. A prévia de cada pull request vai para uma URL de teste da Vercel; a branch principal vai para emanuelmaestre.com.br.

## O que precisa da sua autorização (Etapa 08)

- Criar o projeto na Vercel ligado a este repositório, ou acertar o que já existe. A Vercel CLI deste computador não enxerga o projeto `emanuelmaestreportifolio`.
- Cadastrar os segredos no GitHub: `TELEFONE_CONTATO`, token e IDs da Vercel.
- Criar a conta no Umami e pegar o ID do site.
- Configurar a caixa de entrada de contato@emanuelmaestre.com.br.

## Ordem do desenvolvimento (Etapa 07)

1. Projeto Astro com TypeScript, tokens, fontes, layout base, cabeçalho, menu e rodapé.
2. Coleções de conteúdo, `perfil.yaml` com os dados confirmados e o projeto deste site.
3. Home, Sobre e Currículo, em português e inglês.
4. Projetos.
5. Contato, Privacidade e 404.
6. SEO, JSON-LD, sitemap e checagem de `[PENDENTE]`.
7. PDFs, testes e CI.

Cada página passa pelo critério de aceite da seção 19 antes da próxima.
