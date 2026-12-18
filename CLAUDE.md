# Portfólio Emanuel Maestre

Site pessoal de Emanuel Maestre (emanuelmaestre.com.br). O objetivo é Emanuel ser contratado: ele procura emprego, inclusive no exterior. O site sai em português e inglês.

## Regras permanentes

1. Quando dois requisitos entrarem em conflito, decida nesta ordem: clareza para quem vai contratar, acessibilidade, performance, motion e efeitos.
2. Nunca invente dados pessoais, qualificações, experiências, métricas, certificações ou cargos. A fonte é `docs/perfil-confirmado.md`. Dado que falta vira `[PENDENTE]`, e o build de produção falha se encontrar `[PENDENTE]` em qualquer página.
3. O site não mostra cargo-alvo, nível nem modalidade de contratação (decisão do Emanuel).
4. CPF, RG e data de nascimento nunca entram no repositório, no site ou em PDF publicado. O telefone vem da variável de ambiente `TELEFONE_CONTATO` e aparece só no PDF do currículo e dentro do link do botão do WhatsApp, nunca escrito no repositório. Diploma e certificados originais não são publicados como estão.
5. Segredos ficam só em variáveis de ambiente. Nenhum `.env` vai para o repositório.
6. Peça aprovação ao Emanuel antes de instalar ferramentas globais, autenticar serviços, criar contas, criar o repositório remoto, mexer no DNS ou publicar.
7. Seção sem conteúdo não aparece no site. Nada de "em breve".
8. Antes de instalar ou atualizar pacotes, confira a versão atual no npm e registre em `docs/stack.md`.
9. Toda página passa pelo critério de aceite de responsividade da seção 19.
10. Decisão nova vai para `docs/decisoes.md`, com data e motivo. Dado novo do Emanuel vai para `docs/perfil-confirmado.md`.
11. O site não tem formulário de contato. O contato é pelo WhatsApp (canal principal) e por e-mail com link `mailto:` (decisão do Emanuel).

## Escrita

- Português do Brasil natural e inglês natural, sem tradução palavra por palavra.
- Textos do site diretos e claros, sem clichês de texto gerado por IA, sem linguagem de vendas e sem exagero. Para revisar um texto, use a skill `humanizar`.
- Frases curtas onde recrutadores leem rápido: Home, ficha rápida, currículo.
- Respostas ao Emanuel também curtas e claras, com o essencial primeiro.

## Identidade

- Marca: Emanuel Maestre. Slogan: "Seu problema, meu código."
- Linha descritiva (proposta): "Engenheiro da Computação · IA e Automação · Dados". Em inglês: "Computer Engineer · AI & Automation · Data".
- Domínio: emanuelmaestre.com.br. E-mail: contato@emanuelmaestre.com.br.
- Perfis: github.com/emanuelmaestre, linkedin.com/in/emanuel-maestre, leetcode.com/u/emanuelmaestre. Duolingo: `[PENDENTE]`.

## Níveis dos requisitos

- [OBRIGATÓRIO]: entra no lançamento.
- [DESEJÁVEL]: entra se não atrasar o lançamento.
- [FUTURO]: fica registrado para depois.

## Mapa da documentação

Os arquivos de `docs/` mantêm a numeração de seções do prompt mestre v2.

| Arquivo | Conteúdo | Seções |
|---|---|---|
| `docs/estrategia.md` | Objetivo, identidade, público, oferta, arquitetura da informação | 01 a 05 |
| `docs/paginas.md` | Home, projetos, habilidades, sobre, serviços, currículo, laboratório, contato, perfis externos | 06 a 14 |
| `docs/design-system.md` | Direção criativa, cores, tipografia | 15 a 17 |
| `docs/motion.md` | Linguagem e regras de movimento | 18 |
| `docs/requisitos-tecnicos.md` | Responsividade, acessibilidade, SEO, analytics, arquitetura, segurança, metas | 19 a 24 e 28 |
| `docs/pendencias.md` | O que Emanuel ainda vai fornecer | 25 |
| `docs/plano.md` | Fases, metodologia com aprovações, auditoria e entregáveis | 26, 27 e 29 |
| `docs/mapa-do-site.md` | Etapa 02: rotas PT/EN, jornadas, conteúdo de cada página, SEO e eventos | |
| `docs/wireframes.md` | Etapa 05: páginas, estrutura comum, pendências e testes dos wireframes | |
| `docs/arquitetura.md` | Etapa 06: pastas, rotas, conteúdo, PDF, fontes, SEO, analytics, segurança, testes e CI | |
| `docs/stack.md` | Stack, versões e motivos | |
| `docs/perfil-confirmado.md` | Dados confirmados do Emanuel | |
| `docs/como-preparar-projetos.md` | Guia para Emanuel preparar projetos e o GitHub | |
| `docs/decisoes.md` | Registro de decisões | |
| `docs/inventario-ferramentas.md` | Ferramentas, MCPs e skills do projeto | |
| `docs/historico/` | Prompt mestre v2 completo, só para consulta | |

A seção 00 (ordem de prioridade e níveis) e as seções 30 e 31 (escrita e diretriz final) estão neste arquivo.

## Etapa atual

Etapa 01 (diagnóstico) concluída em 17/12/2026. Etapa 02 (estratégia) aprovada em 17/12/2026 (aprovação 1, ver `docs/mapa-do-site.md`). Etapa 03 (conceitos) aprovada em 17/12/2026: conceito B, Sinal (aprovação 2, ver `docs/conceitos.md` e `prototipos/b-sinal/`). Etapa 04 (design system do conceito B, temas claro e escuro) aprovada em 17/12/2026 (aprovação 3, ver `prototipos/design-system/`). Etapa 05 (wireframes responsivos das 8 páginas da Fase 1) aprovada em 17/12/2026 (ver `docs/wireframes.md` e `prototipos/wireframes/`). Etapa 06 (arquitetura técnica) aprovada em 18/12/2026 (ver `docs/arquitetura.md`). Etapa 07 (desenvolvimento) concluída em 18/12/2026: site em Astro, PDFs, testes e CI. O trabalho vai direto na `main`, sem branch (decisão do Emanuel). A próxima é a Etapa 08 (integrações), que depende das autorizações listadas em `docs/arquitetura.md`. As etapas estão na seção 27 de `docs/plano.md`.

## Diretriz final

O site não deve parecer mais um portfólio da internet. Ele mostra, na prática, que Emanuel une engenharia, design e resolução de problemas, e deixa claro em poucos segundos como contratá-lo. A criatividade vale para o site inteiro, inclusive projetos, currículo, contato e 404.
