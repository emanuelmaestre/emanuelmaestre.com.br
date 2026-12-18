# Páginas e conteúdo

As seções mantêm a numeração do prompt mestre v2, então "seção 19" em qualquer arquivo continua apontando para o mesmo conteúdo. O mapa completo está no `CLAUDE.md`.

## 06. Home [OBRIGATÓRIO]

A primeira tela, sem rolar, inclusive em um celular de 360 × 640, mostra:

- Nome, linha descritiva e slogan com tratamento tipográfico e motion exclusivos.
- Dois chamados: "Baixar currículo" e "Ver projetos". O botão de contato fica sempre visível no cabeçalho.
- Ícones com link para GitHub, LinkedIn, LeetCode e e-mail.

Depois da primeira tela, nesta ordem: ficha rápida (formação, áreas, stack principal, cidade, idiomas), três projetos em destaque, prova social quando existir e um chamado final para contato.

A abertura deve ser marcante sem atrasar o conteúdo. O texto aparece no primeiro carregamento, sem tela de loading e sem introdução que precise terminar antes da leitura. A animação de entrada dura no máximo 1,2 s e não bloqueia cliques nem rolagem. O maior elemento da primeira tela (o que mede o LCP) é o título em texto, nunca um canvas.

## 07. Projetos [OBRIGATÓRIO]

Sem estudo de caso, por decisão do Emanuel em 18/12/2026: não há página por projeto. A página Projetos lista os cartões, e os destaques aparecem na Home.

Cada cartão mostra tipo (acadêmico, pessoal, open source, cliente), ano, resumo de uma linha e tecnologias. O cartão inteiro leva ao site publicado do projeto ou, sem site, ao repositório no GitHub, em nova aba.

Emanuel adiciona os projetos aos poucos, enquanto organiza o GitHub, seguindo `docs/como-preparar-projetos.md`. A meta é ter três projetos antes de divulgar o site. Projetos de cliente só entram com autorização. Filtros por área (web, automação, IA, dados, hardware) entram quando houver mais de seis projetos.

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
- Chamado para o contato pelo WhatsApp ou por e-mail.

O tom é profissional e direto, sem pressão de venda.

## 11. Currículo [OBRIGATÓRIO]

Página em HTML: responsiva, acessível, indexável, com estilo de impressão próprio e sem animações que atrapalhem a leitura. Mostra a data da última atualização.

PDF: download direto pelo nome fixo `Emanuel-Maestre-Curriculo.pdf`, para que o link continue válido quando o arquivo for trocado. O PDF precisa ter texto selecionável (não pode ser imagem), porque sistemas de recrutamento leem o texto. Ele é leve (meta de até 1 MB), tem ordem de leitura simples e não usa barras de nível nas habilidades. O telefone, autorizado por Emanuel, aparece escrito só no PDF e vem da variável de ambiente `TELEFONE_CONTATO`, nunca do repositório.

Acesso ao currículo: cabeçalho, Home, página Sobre e página de contato. Versão em inglês em HTML e PDF (`Emanuel-Maestre-Resume.pdf`). Não crie currículo fictício. O PDF é gerado a partir da página HTML, com os dados de `docs/perfil-confirmado.md`, para que exista uma única fonte.

## 12. Laboratório [DESEJÁVEL]

Experimentos, protótipos, automações, IA, testes de interface, integrações de hardware e software, estudos. Cada item tem status (protótipo, em andamento, pausado, concluído) e data, para não ser confundido com projeto concluído.

## 13. Contato [OBRIGATÓRIO]

Sem formulário, por decisão de Emanuel em 17/12/2026. O site não guarda mensagens nem dados de quem escreve.

- WhatsApp é o canal principal: botão "Chamar no WhatsApp" com link `https://wa.me/<número>?text=<mensagem>` e mensagem pronta no idioma da página. No celular, abre o app; no computador, o WhatsApp instalado ou o WhatsApp Web. O número vem da variável `TELEFONE_CONTATO` e não aparece escrito na página.
- E-mail é a segunda opção: link `mailto:` com assunto pronto, que abre o app de e-mail padrão do aparelho. Se a página não perder o foco em cerca de 1,5 s, nenhum app abriu, e aparecem as opções de escrever pelo Gmail ou pelo Outlook na web.
- Endereço visível com botão "copiar". A confirmação é anunciada para leitores de tela. Se a cópia falhar, o endereço fica selecionado para a pessoa copiar.
- LinkedIn como terceira opção.
- O e-mail do domínio precisa funcionar antes do lançamento: caixa de entrada ou redirecionamento configurado, SPF, DKIM e DMARC no DNS, e teste real de envio e recebimento. Até lá, o botão de e-mail não aparece.
- Nenhum outro dado pessoal entra no site sem autorização.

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
