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
- O problema, em duas ou três frases.
- O que você fez nele.
- Tecnologias usadas.
- Resultado. Use números só se forem verificáveis.
- Links: repositório, site publicado, vídeo.
- Imagens: prints ou GIF, em boa resolução.

Candidatos já conhecidos: desafios da pós em IA e Automação (Rocketseat), o Pitch da pós em Big Data e o próprio portfólio, que será o primeiro estudo de caso.

## 3. Preencher o modelo

Cada projeto vira um arquivo Markdown no site, em português e em inglês. Copie o modelo abaixo, preencha o que tiver e deixe `[PENDENTE]` no que faltar. O site não publica nada que ainda tenha `[PENDENTE]`.

```markdown
---
titulo: "[PENDENTE]"
tipo: "academico"          # academico | pessoal | open-source | cliente
periodo: "[PENDENTE]"      # ex.: "2026" ou "mar. a jun. de 2026"
resumo: "[PENDENTE]"       # até três linhas: problema, solução, resultado
tecnologias: []            # ex.: ["Python", "JavaScript", "MySQL"]
papel: "[PENDENTE]"        # o que você fez
links:
  repositorio: ""
  site: ""
  video: ""
capa: ""                   # caminho da imagem principal
destaque: false            # true para aparecer na Home
---

## Problema

## O que eu fiz

## Decisões técnicas

## Arquitetura

## Resultado

## O que faria diferente hoje
```

Se escrever só a versão em português, a versão em inglês pode ser feita depois e revisada antes de publicar.
