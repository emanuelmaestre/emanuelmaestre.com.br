# Como preparar os projetos

Guia para Emanuel adicionar projetos ao portfólio aos poucos. O site mostra a página de Projetos assim que o primeiro projeto existir. A meta é chegar a três antes de divulgar o site.

## 1. Arrumar o GitHub

Perfil:

- Foto, nome "Emanuel Maestre", bio de uma linha, cidade, link do site e do LinkedIn.
- README de perfil: repositório com o mesmo nome do usuário (`emanuelmaestre/emanuelmaestre`), com uma apresentação curta em inglês e português.
- Fixe até seis repositórios, os melhores primeiro.

Cada repositório que for para o portfólio:

- Nome claro e descrição de uma linha.
- Tópicos (por exemplo `python`, `automation`, `ai`, `data`).
- README em inglês, porque o foco inclui vagas no exterior. Pode ter uma versão em português logo abaixo. O README diz o que o projeto resolve, como rodar, quais tecnologias usa e traz uma imagem ou GIF.
- Licença, se o código for aberto.
- Nenhum arquivo `.env`, senha ou chave de API no repositório.

Repositórios de exercício ou teste que não ajudam a imagem podem ficar privados. Não é preciso apagar nada.

## 2. Juntar o material de cada projeto

- Nome do projeto.
- Tipo: acadêmico, pessoal, open source ou cliente.
- Data ou período.
- Resumo de uma linha: o que o projeto faz.
- Tecnologias usadas.
- Links: repositório, site publicado, vídeo.
- Imagens: prints ou GIF, em boa resolução, para o README do repositório.

Candidatos já conhecidos: desafios da pós em IA e Automação (Rocketseat), o Pitch da pós em Big Data e o próprio portfólio, que já está no site.

## 3. Preencher o modelo

O site não tem página própria para cada projeto: o cartão leva direto ao site publicado ou ao repositório. Por isso o README do repositório é onde o projeto é explicado com calma.

Cada projeto vira um arquivo em `src/content/projetos/pt/` e outro com o mesmo nome em `src/content/projetos/en/`. Copie o modelo abaixo e preencha. O que faltar fica como `[PENDENTE]`, e o site não publica nada que ainda tenha `[PENDENTE]`.

```markdown
---
titulo: "[PENDENTE]"
tipo: academico            # academico | pessoal | open-source | cliente
ano: "[PENDENTE]"          # ex.: "2026"
resumo: "[PENDENTE]"       # uma linha: o que o projeto faz
tecnologias: []            # ex.: ["Python", "JavaScript", "MySQL"]
links:
  repositorio: "https://github.com/emanuelmaestre/..."
  site: ""                 # se tiver, o cartão leva ao site em vez do código
destaque: false            # true para aparecer na Home (até três)
ordem: 10                  # menor aparece primeiro
---
```

Se escrever só a versão em português, a versão em inglês pode ser feita depois e revisada antes de publicar.
