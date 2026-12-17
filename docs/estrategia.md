# Estratégia

As seções mantêm a numeração do prompt mestre v2, então "seção 19" em qualquer arquivo continua apontando para o mesmo conteúdo. O mapa completo está no `CLAUDE.md`.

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
