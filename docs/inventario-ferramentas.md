# Inventário de ferramentas

Levantado na Etapa 01, em 17/12/2026.

## Instalado na máquina

| Ferramenta | Versão | Observação |
|---|---|---|
| Git | 2.55.0 | Repositório local iniciado na branch `main` |
| GitHub CLI (`gh`) | 2.97.0 | Conectado à conta `emanuelmaestre` |
| Vercel CLI | 62.5.0 | Projeto ainda não conectado |
| Node.js | 24.19.0 | Funciona com Astro 7. A stack prevê 26.x, versão padrão da Vercel |
| pnpm | 12.23.0 | A 12.29.0 está disponível |
| Python | 3.12, com PyMuPDF | Usado para ler PDFs |

## MCPs e skills úteis por etapa

| Etapa | Ferramenta | Uso |
|---|---|---|
| Todas | Context7 | Documentação atual de Astro, GSAP e demais bibliotecas |
| Todas | Skill `humanizar` | Revisão dos textos do site |
| Direção criativa | Skill `frontend-design` | Direção visual autoral |
| Direção criativa | MCPs google-fonts e font-mcp | Analisar a tipografia de dan-ross.dev e achar fontes livres equivalentes |
| Direção criativa | Artifacts do Claude | Publicar os protótipos dos três conceitos em página privada para Emanuel avaliar |
| Direção criativa | Figma MCP | Opcional, se Emanuel quiser os conceitos no Figma |
| Motion | Skills `gsap-*` e `motion` | Animações, ScrollTrigger, performance e redução de movimento |
| Motion | Agente `motion-reviewer` | Auditoria de performance das animações |
| Testes | Playwright MCP | Navegação e screenshots nas larguras da seção 19 |
| Testes | Chrome DevTools MCP | Lighthouse e traces de performance |
| Testes | Navegador embutido do app | Prévia do site durante o desenvolvimento |
| Revisão | Skills `web-design-guidelines`, `code-review`, `security-review` | Revisão de UI, acessibilidade, código e segurança |
| Futuro | Supabase MCP | Só se o Supabase entrar (ver `docs/stack.md`) |

Ficam de fora: bibliotecas de componentes prontos (21st, shadcn, Magic UI, Spectrum UI), porque o design é autoral; Rive, After Effects, Premiere e FontForge, sem uso previsto; Three.js MCP, a menos que o conceito aprovado peça WebGL.

## Ações que dependem de autorização do Emanuel

- Repositório público `emanuelmaestre/emanuelmaestre.com.br` criado em 17/12/2026, com autorização.
- Conectar o projeto à Vercel.
- Criar a conta no Umami Cloud.
- Cadastrar a variável `TELEFONE_CONTATO` na Vercel.
- DNS do site configurado em 18/12/2026 (Locaweb apontando para a Vercel). Falta o e-mail contato@: MX, SPF, DKIM e DMARC.
- Instalar o Node.js 26, se ele quiser seguir a versão padrão da Vercel.
