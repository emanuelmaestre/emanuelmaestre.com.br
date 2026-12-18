# Etapa 02: mapa do site, jornadas e conteúdo

Proposta para a aprovação 1. Os textos usam só dados de `docs/perfil-confirmado.md`; o que falta está marcado como `[PENDENTE]`. Os pontos que precisam do seu "sim" estão no fim do arquivo.

## 1. Mapa do site

Português na raiz, inglês em `/en`. Sem redirecionamento automático pelo idioma do navegador: o seletor PT/EN fica sempre visível, e cada página aponta para a versão equivalente na outra língua.

| Página | Português | Inglês | Fase 1 |
|---|---|---|---|
| Home | `/` | `/en` | Sim |
| Projetos | `/projetos` | `/en/projects` | Sim, aparece quando houver o primeiro projeto |
| Sobre | `/sobre` | `/en/about` | Sim |
| Currículo | `/curriculo` | `/en/resume` | Sim |
| Currículo em PDF | `/Emanuel-Maestre-Curriculo.pdf` | `/Emanuel-Maestre-Resume.pdf` | Sim |
| Contato | `/contato` | `/en/contact` | Sim |
| Privacidade | `/privacidade` | `/en/privacy` | Sim |
| Página não encontrada | `/404` | `/en/404` | Sim |
| Laboratório | `/laboratorio` | `/en/lab` | Não (fase 2) |
| Serviços | `/servicos` | `/en/services` | Não (futuro) |

Habilidades, formação, experiência e certificações ficam dentro de Sobre e do Currículo. Ganham página própria só se crescerem muito.

Menu: Projetos, Sobre, Currículo e o botão Contato. Também ficam no cabeçalho o seletor de idioma e o de tema claro e escuro.

Rodapé: GitHub, LinkedIn, LeetCode, e-mail, currículo, privacidade e um link para o código do site no GitHub. Esse link mostra ao tech lead que o próprio site é um projeto aberto.

## 2. Jornadas

Recrutador no Brasil (quase sempre no celular, vindo do LinkedIn):

1. Abre a Home e lê nome e linha descritiva na primeira tela.
2. Toca em "Baixar currículo" e recebe o PDF.

Meta: currículo em no máximo dois toques. Caminho alternativo: ficha rápida, depois LinkedIn.

Recrutador no exterior:

1. Chega por um link para `/en`, compartilhado no LinkedIn ou no currículo em inglês.
2. Mesmo fluxo, com o currículo em inglês.

Se cair na versão em português, o seletor EN está na primeira tela.

Tech lead ou gestor técnico (de 3 a 5 minutos):

1. Home, depois um projeto em destaque.
2. Abre o repositório do projeto no GitHub ou o código do próprio site.
3. Vai para o LinkedIn ou o contato.

Cliente (secundário): chega ao Contato e chama no WhatsApp ou manda e-mail.

## 3. Conteúdo de cada página

### Home

1. Abertura (primeira tela, inclusive no celular):

   | | Português | Inglês |
   |---|---|---|
   | Nome | Emanuel Maestre | Emanuel Maestre |
   | Linha descritiva | Engenheiro da Computação · IA e Automação · Dados | Computer Engineer · AI & Automation · Data |
   | Slogan | Seu problema, meu código. | Your problem, my code. |
   | Botões | Baixar currículo · Ver projetos | Download resume · See projects |

   Abaixo dos botões, ícones de GitHub, LinkedIn e LeetCode, e o e-mail quando a caixa de entrada estiver funcionando.

2. Ficha rápida:

   | Campo | Conteúdo |
   |---|---|
   | Formação | Engenharia da Computação (2021) · Pós em IA e Automação (2026) · Pós em Big Data (2021-2022) |
   | Áreas | IA generativa, agentes e automação, análise de dados |
   | Stack | Python, JavaScript, Java, MySQL, Git |
   | Base | Ribeirão Preto, SP, Brasil |
   | Idiomas | Português (nativo) · Inglês `[PENDENTE: nota do teste]` |

3. Projetos em destaque: até três cards. O bloco aparece quando houver projeto marcado como destaque.
4. Chamada final: "Vamos conversar?", com os botões "Chamar no WhatsApp" e "Enviar e-mail".

### Projetos

- Lista de cards com título, tipo (acadêmico, pessoal, open source, cliente), ano, resumo de uma linha e tecnologias.
- Filtro por área quando passar de seis projetos.
- Sem estudo de caso (decisão de 18/12/2026): o cartão leva direto ao site publicado ou ao repositório.

### Sobre

1. Texto curto (rascunho para você aprovar ou mudar):

   > Sou Engenheiro da Computação, formado em 2021 pelo Centro Universitário Estácio de Ribeirão Preto. Tenho pós-graduação em IA e Automação pela Faculdade de Tecnologia Rocketseat e pós em Big Data pela Pós Descomplica. Trabalho com IA generativa, agentes, automação e análise de dados. Moro em Ribeirão Preto (SP).

2. Habilidades por grupo. Cada uma leva aos projetos em que foi usada.
3. Formação: as três formações com instituição e datas. Cursos livres (SENAI, Curso em Vídeo) num grupo menor.
4. Experiência, só cargo, empresa e período:
   - Gerente Administrativo, Padrão Prático Postes de Concreto, 2017 até hoje.
   - Operador de Máquina, Keiji Nissan, 2015 a 2017.
   - Assistente Administrativo, Padrão Prático Postes de Concreto, 2011 a 2014.
5. Certificações: a pós em IA e Automação, com link de validação. Antes, é preciso conferir o que a página de validação da Rocketseat mostra.
6. Idiomas.

Foto profissional no topo, quando você enviar.

### Currículo

- Página em HTML com: nome, linha descritiva, cidade, e-mail, LinkedIn, GitHub e site; resumo de duas linhas; formação; experiência; habilidades; cursos; idiomas; projetos (quando houver).
- Botões para o PDF em português e em inglês. O PDF é gerado a partir dessa página e é o único lugar onde o telefone aparece escrito.
- Estilo próprio para impressão.

### Contato

- Texto: "Para vagas, projetos ou uma conversa, me chame no WhatsApp ou mande um e-mail."
- Botão "Chamar no WhatsApp", com a mensagem pronta "Olá, Emanuel. Vi seu portfólio e gostaria de conversar." Em inglês: "Hi Emanuel, I saw your portfolio and would like to talk."
- Botão "Enviar e-mail", com o assunto "Contato pelo portfólio" (em inglês, "Contact from your portfolio"), e o endereço com botão "copiar". Entra quando a caixa de entrada estiver funcionando.
- LinkedIn como terceira opção.

### Privacidade

O site não tem formulário e não pede dados pessoais. O analytics não usa cookies. Ao tocar em WhatsApp ou e-mail, a conversa segue nesses serviços. A página diz com quem falar.

### Página não encontrada

"Esta página não existe.", com links para o início e para Projetos. O tratamento visual sai do conceito aprovado na Etapa 03.

## 4. SEO por página

| Página | Título (PT) | Título (EN) |
|---|---|---|
| Home | Emanuel Maestre \| Engenheiro da Computação, IA e Automação | Emanuel Maestre \| Computer Engineer, AI & Automation |
| Projetos | Projetos \| Emanuel Maestre | Projects \| Emanuel Maestre |
| Sobre | Sobre \| Emanuel Maestre | About \| Emanuel Maestre |
| Currículo | Currículo \| Emanuel Maestre | Resume \| Emanuel Maestre |
| Contato | Contato \| Emanuel Maestre | Contact \| Emanuel Maestre |

Descrição da Home:

- PT: "Portfólio de Emanuel Maestre, Engenheiro da Computação com pós em IA e Automação. Projetos, currículo e contato."
- EN: "Portfolio of Emanuel Maestre, Computer Engineer with a postgraduate degree in AI and Automation. Projects, resume and contact."

Cada página tem `hreflang` apontando para a versão na outra língua.

## 5. Eventos de conversão (Umami)

| Evento | Quando |
|---|---|
| `baixar-curriculo` | Clique no PDF, com o idioma |
| `abrir-linkedin`, `abrir-github`, `abrir-leetcode` | Clique nos perfis |
| `copiar-email` | Clique em "copiar" |
| `abrir-whatsapp` | Clique em "Chamar no WhatsApp", com a página de origem |
| `abrir-email` | Clique em "Enviar e-mail" |
| `trocar-idioma` | Clique no seletor PT/EN |

## 6. Para aprovar

1. Rotas em português na raiz e em inglês em `/en`, com nomes traduzidos.
2. Menu: Projetos, Sobre, Currículo e Contato.
3. Linha descritiva: "Engenheiro da Computação · IA e Automação · Dados".
4. Frase de disponibilidade: "Aberto a oportunidades no Brasil e no exterior." Retirada da Home em 17/12/2026, a pedido do Emanuel.
5. Texto do Sobre.
6. Habilidades, formação e experiência dentro de Sobre e do Currículo, sem páginas próprias.
7. Link para o código do site no rodapé.
