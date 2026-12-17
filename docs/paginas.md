# Páginas e conteúdo

As seções mantêm a numeração do prompt mestre v2, então "seção 19" em qualquer arquivo continua apontando para o mesmo conteúdo. O mapa completo está no `CLAUDE.md`.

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

## 14. Perfis externos: GitHub, LinkedIn, LeetCode e Duolingo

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
