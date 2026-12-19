# Roteiro de auditoria do site

Use este roteiro para revisar o site inteiro antes de cada entrega grande. Ele pode ser colado como prompt para o Claude:

> Faça uma auditoria completa do site emanuelmaestre.com.br seguindo `docs/auditoria.md`. Rode cada verificação, liste o que encontrou por gravidade (bloqueia, importante, ajuste fino), corrija o que for seguro corrigir sem mudar decisões do Emanuel, rode build e testes e me diga o que ficou pendente e por quê.

## 1. Build e código

- `pnpm check` sem erros nem avisos.
- `pnpm build` sem erro, com a lista de `[PENDENTE]` conferida.
- `pnpm test` e `pnpm test:e2e` passando, também com `TELEFONE_CONTATO` de teste.
- Nenhum arquivo, componente, script, estilo, texto de tradução ou imagem sem uso.
- Nenhum link interno apontando para página que não existe mais (contato, sobre).

## 2. Conteúdo e dados

- Nada inventado: tudo confere com `docs/perfil-confirmado.md`.
- Português e inglês dizem a mesma coisa.
- Nenhuma página fala de Vercel, formulário, página Contato ou Sobre que não existem mais.
- Telefone, CPF, RG e data de nascimento fora do repositório e do texto das páginas.

## 3. Navegação e interação

- Menu do computador e do celular abrem, fecham e levam ao lugar certo.
- Âncoras (`#sobre`, `#contato`) param abaixo do topo fixo.
- Redirecionamentos antigos funcionam (`/sobre/`, `/contato/`, `/en/about/`, `/en/contact/`).
- Botões: ver currículo, baixar, copiar e-mail, WhatsApp, troca de tema e de idioma.
- Trilha de certificações: Mais/Menos, picos, alfinetes, visor de certificado.

## 4. Responsividade

- Larguras 320, 360, 390, 768, 1024, 1280 e 1440 px, sem rolagem lateral.
- Toque com alvo mínimo de 44 px.
- Textos sem cortar nem sobrepor.

## 5. Acessibilidade

- axe sem violações nas páginas, nos temas claro e escuro.
- Foco visível e ordem de foco lógica; diálogos prendem e devolvem o foco.
- Contraste mínimo AA.
- Movimento reduzido respeitado.

## 6. Performance

- Página inicial leve: peso total, fontes, imagens e SVGs grandes.
- Nada carregado de terceiros sem necessidade.
- Imagens com tamanho declarado, sem salto de layout.

## 7. Segurança e privacidade

- CSP sem violações no console.
- Cabeçalhos de segurança no site publicado.
- Links externos com `rel="noopener"`.
- Página de Privacidade fiel ao que o site faz de verdade.

## 8. SEO

- Título e descrição únicos por página, `hreflang` PT/EN, `canonical`, `sitemap`, `robots.txt`.
- Imagem de compartilhamento (Open Graph) existe e abre.
- Dados estruturados (JSON-LD) válidos.
