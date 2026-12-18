import re, random, sys
from pathlib import Path

RAIZ = Path(sys.argv[1])
DS = RAIZ / "prototipos" / "design-system" / "index.html"
SAIDA = RAIZ / "prototipos" / "wireframes"

ds = DS.read_text(encoding="utf-8")
sprite = re.search(r'<svg width="0" height="0".*?</svg>\n', ds, re.S).group(0)

EMAIL = "contato@emanuelmaestre.com.br"
MAILTO = f"mailto:{EMAIL}?subject=Contato%20pelo%20portf%C3%B3lio"
GMAIL = f"https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to={EMAIL}&amp;su=Contato%20pelo%20portf%C3%B3lio"
OUTLOOK = f"https://outlook.office.com/mail/deeplink/compose?to={EMAIL}&amp;subject=Contato%20pelo%20portf%C3%B3lio"

PAGINAS = [
    ("index.html", "Home"),
    ("projetos.html", "Projetos"),
    ("caso.html", "Estudo de caso"),
    ("sobre.html", "Sobre"),
    ("curriculo.html", "Currículo"),
    ("contato.html", "Contato"),
    ("privacidade.html", "Privacidade"),
    ("404.html", "404"),
]

def ic(nome, marca=False):
    cls = "icone-marca" if marca else "icone"
    return f'<svg class="{cls}" aria-hidden="true"><use href="#i-{nome}"/></svg>'

def cur(arquivo, atual, menu=None):
    alvo = menu or arquivo
    return ' aria-current="page"' if alvo == atual else ""

PERFIS = f'''<ul class="perfis" aria-label="Perfis">
        <li><a href="https://github.com/emanuelmaestre" aria-label="GitHub (abre em nova aba)" target="_blank" rel="noopener">{ic("github", True)}</a></li>
        <li><a href="https://www.linkedin.com/in/emanuel-maestre" aria-label="LinkedIn (abre em nova aba)" target="_blank" rel="noopener">{ic("linkedin", True)}</a></li>
        <li><a href="https://leetcode.com/u/emanuelmaestre" aria-label="LeetCode (abre em nova aba)" target="_blank" rel="noopener">{ic("leetcode", True)}</a></li>
        <li><a href="{MAILTO}" aria-label="E-mail">{ic("email")}</a></li>
      </ul>'''

def alternativas():
    return f'''<div class="alternativas" hidden>
          <p>Nenhum app de e-mail abriu? Escreva pelo navegador:</p>
          <p class="alternativas-links">
            <a href="{GMAIL}" target="_blank" rel="noopener" class="link-externo">Gmail{ic("externo")}</a>
            <a href="{OUTLOOK}" target="_blank" rel="noopener" class="link-externo">Outlook{ic("externo")}</a>
          </p>
        </div>'''

def botoes_contato():
    return f'''<a class="botao botao-cheio" href="#" data-whatsapp>{ic("whatsapp", True)}Chamar no WhatsApp</a>
          <a class="botao botao-contorno" href="{MAILTO}" data-email>{ic("email")}Enviar e-mail</a>'''

def montar(arquivo, titulo, descricao, corpo, menu=None, classe_main=""):
    faixa = " ".join(
        f'<a href="{a}"{cur(a, arquivo)}>{n}</a>' for a, n in PAGINAS
    )
    m = menu
    return f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{titulo}</title>
<meta name="description" content="{descricao}">
<script>
  try {{
    const t = localStorage.getItem("tema");
    if (t === "claro" || t === "escuro") document.documentElement.dataset.tema = t;
    if (localStorage.getItem("notas") === "0") document.documentElement.classList.add("sem-notas");
  }} catch (_) {{}}
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Geist:wght@400..700&family=Geist+Mono:wght@400..500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../design-system/tokens.css">
<link rel="stylesheet" href="../design-system/componentes.css">
<link rel="stylesheet" href="base.css">
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<div class="faixa-wf">
  <div class="envoltorio faixa-dentro">
    <span>Wireframe, Etapa 05</span>
    <nav aria-label="Páginas do wireframe">{faixa}</nav>
    <button class="alternar-notas" type="button" aria-pressed="true">Esconder notas</button>
  </div>
</div>
{sprite}
<header class="topo">
  <div class="envoltorio topo-dentro">
    <a class="marca" href="index.html">{ic("sinal").replace('class="icone"', 'class="icone marca-icone"')}<span>Emanuel Maestre</span></a>
    <nav class="menu-desktop" aria-label="Principal">
      <a href="projetos.html"{cur(arquivo, "projetos.html", m)}>Projetos</a>
      <a href="sobre.html"{cur(arquivo, "sobre.html", m)}>Sobre</a>
      <a href="curriculo.html"{cur(arquivo, "curriculo.html", m)}>Currículo</a>
    </nav>
    <div class="topo-controles">
      <span class="idioma" role="group" aria-label="Idioma"><a href="{arquivo}" aria-current="true" lang="pt-BR">PT</a><a href="{arquivo}" lang="en" hreflang="en">EN</a></span>
      <button class="botao-icone botao-tema" type="button" aria-label="Mudar o tema">{ic("sol").replace('class="icone"', 'class="icone tema-sol"')}{ic("lua").replace('class="icone"', 'class="icone tema-lua"')}</button>
    </div>
    <a class="botao botao-contorno botao-contato" href="contato.html"{cur(arquivo, "contato.html", m)}>Contato</a>
    <button class="botao-icone botao-menu" type="button" aria-expanded="false" aria-controls="menu-movel" aria-label="Abrir menu">{ic("menu")}</button>
  </div>
</header>

<dialog class="menu-movel" id="menu-movel" aria-label="Menu">
  <div class="menu-movel-topo">
    <a class="marca" href="index.html">{ic("sinal").replace('class="icone"', 'class="icone marca-icone"')}<span>Emanuel Maestre</span></a>
    <button class="botao-icone fechar-menu" type="button" aria-label="Fechar menu" autofocus>{ic("fechar")}</button>
  </div>
  <nav aria-label="Principal">
    <a href="index.html"{cur(arquivo, "index.html", m)}>Início</a>
    <a href="projetos.html"{cur(arquivo, "projetos.html", m)}>Projetos</a>
    <a href="sobre.html"{cur(arquivo, "sobre.html", m)}>Sobre</a>
    <a href="curriculo.html"{cur(arquivo, "curriculo.html", m)}>Currículo</a>
    <a href="contato.html"{cur(arquivo, "contato.html", m)}>Contato</a>
  </nav>
  <a class="botao botao-cheio" href="contato.html">{ic("whatsapp", True)}Chamar no WhatsApp</a>
  <div class="menu-movel-rodape">
    {PERFIS}
    <div class="menu-movel-ajustes">
      <span class="idioma" role="group" aria-label="Idioma"><a href="{arquivo}" aria-current="true" lang="pt-BR">PT</a><a href="{arquivo}" lang="en" hreflang="en">EN</a></span>
      <button class="botao-icone botao-tema" type="button" aria-label="Mudar o tema">{ic("sol").replace('class="icone"', 'class="icone tema-sol"')}{ic("lua").replace('class="icone"', 'class="icone tema-lua"')}</button>
    </div>
  </div>
</dialog>

<main id="conteudo" class="envoltorio{(" " + classe_main) if classe_main else ""}">
{corpo}
</main>

<footer class="rodape">
  <div class="envoltorio rodape-grade">
    <div>
      <p class="rodape-nome">Emanuel Maestre</p>
      <p class="rodape-slogan">Seu problema, meu código.</p>
    </div>
    <nav class="rodape-links" aria-label="Rodapé">
      <div>
        <p class="leitura">Contato</p>
        <ul>
          <li><a href="contato.html">WhatsApp</a></li>
          <li><a href="{MAILTO}">E-mail</a></li>
        </ul>
      </div>
      <div>
        <p class="leitura">Perfis</p>
        <ul>
          <li><a href="https://github.com/emanuelmaestre" target="_blank" rel="noopener">GitHub{ic("externo")}</a></li>
          <li><a href="https://www.linkedin.com/in/emanuel-maestre" target="_blank" rel="noopener">LinkedIn{ic("externo")}</a></li>
          <li><a href="https://leetcode.com/u/emanuelmaestre" target="_blank" rel="noopener">LeetCode{ic("externo")}</a></li>
        </ul>
      </div>
      <div>
        <p class="leitura">Site</p>
        <ul>
          <li><a href="curriculo.html">Currículo</a></li>
          <li><a href="privacidade.html">Privacidade</a></li>
          <li><a href="https://github.com/emanuelmaestre/emanuelmaestre.com.br" target="_blank" rel="noopener">Código deste site{ic("externo")}</a></li>
        </ul>
      </div>
    </nav>
  </div>
  <div class="envoltorio rodape-base">
    <p>Ribeirão Preto, SP, Brasil</p>
    <p>emanuelmaestre.com.br</p>
  </div>
</footer>

<script src="base.js"></script>
</body>
</html>
'''

CARTAO_PROJETO = '''<article class="projeto">
        <svg class="projeto-onda" viewBox="0 0 246 40" aria-hidden="true">
          <path d="M0 20 L6 12 L10 29 L15 8 L20 26 L24 15 L30 31 L34 10 L40 24 L46 14 L52 27 L58 17 L64 23 L72 18 Q86 6 100 20 T128 20 T156 20 T184 20 T212 20 T240 20" />
          <circle cx="240" cy="20" r="3.5" />
        </svg>
        <div>
          <p class="leitura">Pessoal, 2026</p>
          <{h} class="subtitulo projeto-titulo"><a href="caso.html">Portfólio emanuel<wbr>maestre<wbr>.com.br</a></{h}>
          <p>Site bilíngue e leve, feito para o recrutador chegar ao currículo em até dois toques.</p>
          <p class="leitura">Astro, TypeScript, CSS, GSAP, Vercel</p>
        </div>
      </article>'''

# ---------------- Home
home = f'''  <section class="abertura" aria-labelledby="nome">
    <h1 class="titulo-nome" id="nome">Emanuel Maestre</h1>
    <p class="linha-descritiva"><span>Engenheiro da Computação</span><span class="separador"> · </span><span>IA e Automação · Dados</span></p>
    <p class="slogan sinal"><span class="slogan-entrada">Seu problema,</span> <canvas class="onda" aria-hidden="true"></canvas> <span class="slogan-saida">meu código.</span></p>
    <div class="acoes">
      <a class="botao botao-cheio" href="curriculo.html">{ic("baixar")}Baixar currículo</a>
      <a class="botao botao-contorno" href="projetos.html">Ver projetos</a>
      {PERFIS}
    </div>
    <p class="nota-wf">A primeira tela mostra nome, linha descritiva, slogan, os dois botões e os perfis, inclusive num celular de 360 × 640. O texto aparece no primeiro carregamento; a onda é decorativa e termina em 1,2 s. No site, "Baixar currículo" baixa o PDF direto. O ícone de e-mail só entra quando a caixa de entrada funcionar.</p>
  </section>

  <section class="bloco" aria-labelledby="t-resumo">
    <h2 class="titulo-secao" id="t-resumo">Em resumo</h2>
    <dl class="leituras">
      <div><dt>Formação</dt><dd>Engenharia da Computação (2021), pós em IA e Automação (2026), pós em Big Data (2021-2022)</dd></div>
      <div><dt>Áreas</dt><dd>IA generativa, agentes e automação, análise de dados</dd></div>
      <div><dt>Stack</dt><dd>Python, JavaScript, Java, MySQL, Git</dd></div>
      <div><dt>Base</dt><dd>Ribeirão Preto, SP, Brasil</dd></div>
      <div><dt>Idiomas</dt><dd>Português (nativo). Inglês: <span class="pendente">[PENDENTE: nota do teste]</span></dd></div>
    </dl>
  </section>

  <section class="bloco" aria-labelledby="t-projetos">
    <h2 class="titulo-secao" id="t-projetos">Projetos</h2>
    <div class="lista-projetos">
      {CARTAO_PROJETO.format(h="h3")}
    </div>
    <p class="nota-wf">Até três projetos em destaque. Com mais de três, entra o link "Ver todos os projetos". O bloco some se não houver projeto marcado como destaque.</p>
  </section>

  <section class="conversa" id="contato" aria-labelledby="t-conversa" data-contato>
    <h2 class="titulo-secao" id="t-conversa">Vamos conversar?</h2>
    <p>Para vagas, projetos ou uma conversa, me chame no WhatsApp ou mande um e-mail.</p>
    <div class="acoes">
      {botoes_contato()}
    </div>
    <p class="status" role="status" aria-live="polite"></p>
    {alternativas()}
  </section>'''

# ---------------- Projetos
projetos = f'''  <div class="pagina-topo">
    <h1 class="titulo-pagina">Projetos</h1>
    <p class="destaque">Cada projeto tem um estudo de caso com o problema, as decisões técnicas e o resultado.</p>
  </div>
  <section class="bloco" aria-label="Lista de projetos">
    <div class="lista-projetos">
      {CARTAO_PROJETO.format(h="h2")}
    </div>
    <p class="nota-wf">Cada projeto novo é um arquivo em Markdown, nos dois idiomas, seguindo docs/como-preparar-projetos.md. O cartão mostra tipo (pessoal, acadêmico, open source, cliente), ano, resumo de uma linha e tecnologias. O filtro por área aparece quando passar de seis projetos. Meta: três estudos de caso antes de divulgar o site.</p>
  </section>'''

# ---------------- Estudo de caso
caso = f'''  <div class="pagina-topo">
    <p class="trilha"><a href="projetos.html">Projetos</a> / Portfólio</p>
    <h1 class="titulo-pagina">Portfólio emanuel<wbr>maestre<wbr>.com.br</h1>
    <ul class="caso-meta">
      <li><span>Tipo</span>Pessoal</li>
      <li><span>Ano</span>2026</li>
      <li><span>Papel</span>Estratégia, design e desenvolvimento</li>
      <li><span>Código</span><a href="https://github.com/emanuelmaestre/emanuelmaestre.com.br" target="_blank" rel="noopener">Repositório no GitHub</a></li>
    </ul>
    <dl class="resumo">
      <div><dt>Problema</dt><dd>Recrutadores passam poucos segundos em cada portfólio, muitas vezes pelo celular.</dd></div>
      <div><dt>Solução</dt><dd>Site estático em português e inglês, com o currículo a dois toques da Home.</dd></div>
      <div><dt>Resultado</dt><dd><span class="pendente">[PENDENTE: métricas medidas depois da publicação]</span></dd></div>
    </dl>
    <p class="nota-wf">Resumo de três linhas para quem não vai ler o resto. O papel ainda precisa ser confirmado: Emanuel decide como citar o uso de IA (Claude Code) no desenvolvimento.</p>
  </div>

  <section class="bloco" aria-labelledby="t-contexto">
    <h2 class="titulo-secao" id="t-contexto">Contexto</h2>
    <div class="texto">
      <p>Recrutadores precisam achar o currículo e um jeito de contato sem procurar. Vagas no exterior pedem a mesma informação em inglês. O site também é a primeira prova técnica: o código fica aberto no GitHub.</p>
    </div>
  </section>

  <section class="bloco" aria-labelledby="t-arq">
    <h2 class="titulo-secao" id="t-arq">Caminho do sinal</h2>
    <p class="caminho-titulo">Do conteúdo ao visitante</p>
    <ol class="caminho">
      <li style="--d:0s"><strong>Conteúdo</strong><span>Markdown, PT e EN</span><p>Projetos e textos ficam em arquivos, um por idioma.</p></li>
      <li style="--d:.45s"><strong>Build</strong><span>Astro, TypeScript</span><p>Gera páginas estáticas e só envia JavaScript onde há interação.</p></li>
      <li style="--d:.9s"><strong>Páginas estáticas</strong><span>HTML, CSS, pouco JS</span><p>Páginas leves, que abrem rápido no 4G.</p></li>
      <li style="--d:1.35s"><strong>CDN</strong><span>Vercel</span><p>Hospedagem com deploy a cada commit.</p></li>
    </ol>
    <p class="caminho-titulo">Do visitante ao contato</p>
    <ol class="caminho caminho-curto">
      <li style="--d:0s"><strong>WhatsApp</strong><span>wa.me</span><p>Abre a conversa com uma mensagem pronta, no app ou no WhatsApp Web.</p></li>
      <li style="--d:.45s"><strong>E-mail</strong><span>mailto</span><p>Abre o app de e-mail do aparelho, com opção de copiar o endereço.</p></li>
    </ol>
  </section>

  <section class="bloco" aria-labelledby="t-decisoes">
    <h2 class="titulo-secao" id="t-decisoes">Decisões</h2>
    <dl class="decisoes">
      <div><dt>Sem servidor nem banco de dados</dt><dd>O site é todo estático e não guarda dados de ninguém. A Vercel entrega as páginas pela CDN.</dd></div>
      <div><dt>Português e inglês desde o início</dt><dd>Rotas próprias para cada idioma, sem redirecionar pelo navegador.</dd></div>
      <div><dt>Currículo em dois toques</dt><dd>O botão aparece na abertura da Home e no menu em todas as páginas.</dd></div>
      <div><dt>Movimento só onde explica</dt><dd>A onda mostra a ideia do slogan uma vez. Com movimento reduzido, ela já aparece limpa.</dd></div>
      <div><dt>Ficou de fora: formulário de contato</dt><dd>WhatsApp e e-mail chegam direto à pessoa, sem servidor, chave de API nem antispam para manter.</dd></div>
      <div><dt>Ficou de fora: Next.js e Tailwind</dt><dd>O site não precisa de servidor, e o design system ficou mais limpo em CSS com tokens.</dd></div>
    </dl>
  </section>

  <section class="bloco" aria-labelledby="t-tec">
    <h2 class="titulo-secao" id="t-tec">Tecnologias</h2>
    <p class="texto"><a href="sobre.html#habilidades">Astro</a>, <a href="sobre.html#habilidades">TypeScript</a>, <a href="sobre.html#habilidades">JavaScript</a>, CSS com tokens, GSAP, Vercel, Umami, Playwright e axe.</p>
    <p class="nota-wf">Cada tecnologia leva ao grupo dela na seção de habilidades do Sobre.</p>
  </section>

  <section class="bloco" aria-labelledby="t-resultado">
    <h2 class="titulo-secao" id="t-resultado">Resultado</h2>
    <div class="texto">
      <p><span class="pendente">[PENDENTE: notas do Lighthouse e tempo de carregamento no 4G, medidos depois da publicação]</span></p>
    </div>
    <h3 class="subtitulo">O que eu faria diferente</h3>
    <div class="texto">
      <p><span class="pendente">[PENDENTE: escrito depois da publicação]</span></p>
    </div>
  </section>

  <section class="conversa" aria-labelledby="t-proximo">
    <h2 class="titulo-secao" id="t-proximo">Gostou do projeto?</h2>
    <p>O código está aberto no GitHub. Para conversar sobre uma vaga, fale comigo.</p>
    <div class="acoes">
      <a class="botao botao-cheio" href="contato.html">Falar comigo</a>
      <a class="botao botao-contorno" href="https://github.com/emanuelmaestre/emanuelmaestre.com.br" target="_blank" rel="noopener">Ver o código{ic("externo")}</a>
    </div>
  </section>'''

# ---------------- Sobre
sobre = f'''  <div class="pagina-topo">
    <h1 class="titulo-pagina">Sobre</h1>
  </div>
  <section class="sobre-abertura" aria-label="Apresentação">
    <div class="foto-wf">Foto profissional<br><span class="pendente">[PENDENTE]</span></div>
    <div>
      <p class="sobre-texto">Sou Engenheiro da Computação, formado em 2021 pelo Centro Universitário Estácio de Ribeirão Preto. Tenho pós-graduação em IA e Automação pela Faculdade de Tecnologia Rocketseat e pós em Big Data pela Pós Descomplica. Trabalho com IA generativa, agentes, automação e análise de dados. Moro em Ribeirão Preto (SP) e estou aberto a oportunidades no Brasil e no exterior.</p>
      <div class="acoes" style="margin-top: var(--e-5)">
        <a class="botao botao-cheio" href="curriculo.html">{ic("baixar")}Baixar currículo</a>
      </div>
      <p class="nota-wf">Sem foto, o texto ocupa a largura toda. A foto entra quando Emanuel enviar.</p>
    </div>
  </section>

  <section class="bloco" id="habilidades" aria-labelledby="t-hab">
    <h2 class="titulo-secao" id="t-hab">Habilidades</h2>
    <dl class="leituras habilidades">
      <div><dt>Linguagens</dt><dd>Python, <a href="caso.html">JavaScript</a>, Java</dd></div>
      <div><dt>IA e automação</dt><dd>IA generativa, agentes, automação de processos</dd></div>
      <div><dt>Dados</dt><dd>Análise de dados e inteligência de negócios, MySQL</dd></div>
      <div><dt>Ferramentas</dt><dd>Git e GitHub</dd></div>
      <div><dt>Algoritmos</dt><dd>Prática no <a href="https://leetcode.com/u/emanuelmaestre" target="_blank" rel="noopener">LeetCode</a></dd></div>
    </dl>
    <p class="nota-wf">Só habilidades confirmadas. Cada uma leva aos projetos em que foi usada; por enquanto só o JavaScript tem projeto (este site). Faltam as ferramentas usadas na pós de IA e Automação.</p>
  </section>

  <section class="bloco" aria-labelledby="t-form">
    <h2 class="titulo-secao" id="t-form">Formação</h2>
    <ol class="linha-tempo">
      <li><span class="periodo">2026</span><strong>Pós-graduação em IA e Automação</strong><span class="local">Faculdade de Tecnologia Rocketseat, 360 h</span></li>
      <li><span class="periodo">2021 a 2022</span><strong>Pós-graduação em Big Data</strong><span class="local">Pós Descomplica</span><span class="extra"><span class="pendente">[PENDENTE: certificado de conclusão]</span></span></li>
      <li><span class="periodo">2016 a 2021</span><strong>Engenharia da Computação</strong><span class="local">Centro Universitário Estácio de Ribeirão Preto</span></li>
    </ol>
    <div class="grupo-menor">
      <h3 class="subtitulo">Cursos livres</h3>
      <ul class="lista-simples">
        <li><div>Git e GitHub, 20 h<span class="local">Curso em Vídeo</span></div><span class="periodo">2022</span></li>
        <li><div>Python 3, Mundo 1<span class="local">Curso em Vídeo</span></div><span class="periodo">2022 a 2023</span></li>
        <li><div>Desenvolvedor de App Android<span class="local">SENAI-SP</span></div><span class="periodo">2017</span></li>
        <li><div>Programação em Java<span class="local">SENAI-SP</span></div><span class="periodo">2017</span></li>
      </ul>
    </div>
  </section>

  <section class="bloco" aria-labelledby="t-exp">
    <h2 class="titulo-secao" id="t-exp">Experiência</h2>
    <ol class="linha-tempo">
      <li class="atual"><span class="periodo">2017 até hoje</span><strong>Gerente Administrativo</strong><span class="local">Padrão Prático Postes de Concreto</span></li>
      <li><span class="periodo">2015 a 2017</span><strong>Operador de Máquina</strong><span class="local">Keiji Nissan</span></li>
      <li><span class="periodo">2011 a 2014</span><strong>Assistente Administrativo</strong><span class="local">Padrão Prático Postes de Concreto</span></li>
    </ol>
    <p class="nota-wf">Só cargo, empresa e período, por decisão de Emanuel. Desafios e resultados entram depois. O ponto ciano marca o que está em andamento.</p>
  </section>

  <section class="bloco" aria-labelledby="t-cert">
    <h2 class="titulo-secao" id="t-cert">Certificados</h2>
    <ul class="lista-simples">
      <li><div>Pós-graduação em IA e Automação<span class="local">Faculdade de Tecnologia Rocketseat, concluída em 30/10/2026. <span class="pendente">[PENDENTE: link de validação]</span></span></div><span class="periodo">2026</span></li>
      <li><div>Git e GitHub<span class="local">Curso em Vídeo, concluído em 07/12/2022. <span class="pendente">[PENDENTE: link de validação]</span></span></div><span class="periodo">2022</span></li>
    </ul>
    <p class="nota-wf">Os certificados originais mostram CPF, RG e data de nascimento e não vão ao ar. O site usa o link oficial de validação, depois de conferir o que a página de validação exibe.</p>
  </section>

  <section class="bloco" aria-labelledby="t-idiomas">
    <h2 class="titulo-secao" id="t-idiomas">Idiomas</h2>
    <dl class="leituras">
      <div><dt>Português</dt><dd>Nativo</dd></div>
      <div><dt>Inglês</dt><dd class="idioma-linha"><span class="pendente">[PENDENTE: nota do Duolingo English Test]</span></dd></div>
    </dl>
    <p class="nota-wf">Com o resultado, entram a nota, a data, o link oficial e o ícone do Duolingo com link para o perfil.</p>
  </section>'''

# ---------------- Currículo
curriculo = f'''  <div class="pagina-topo">
    <h1 class="titulo-pagina">Currículo</h1>
    <div class="acoes cv-acoes">
      <a class="botao botao-cheio" href="#">{ic("baixar")}Baixar PDF</a>
      <a class="botao botao-contorno" href="#" hreflang="en">{ic("baixar")}PDF em inglês</a>
    </div>
    <p class="cv-atualizado">Atualizado em 17/12/2026</p>
    <p class="nota-wf">Os PDFs (Emanuel-Maestre-Curriculo.pdf e Emanuel-Maestre-Resume.pdf) são gerados desta página no build. O telefone aparece escrito só no PDF, vindo da variável TELEFONE_CONTATO.</p>
  </div>

  <article class="cv" aria-labelledby="cv-nome">
    <header>
      <h2 class="cv-nome" id="cv-nome">Emanuel Maestre</h2>
      <p class="cv-linha">Engenheiro da Computação · IA e Automação · Dados</p>
      <ul class="cv-contatos">
        <li>Ribeirão Preto, SP, Brasil</li>
        <li><a href="{MAILTO}">{EMAIL}</a></li>
        <li><a href="https://www.linkedin.com/in/emanuel-maestre">linkedin.com/in/emanuel-maestre</a></li>
        <li><a href="https://github.com/emanuelmaestre">github.com/emanuelmaestre</a></li>
        <li><a href="index.html">emanuelmaestre.com.br</a></li>
      </ul>
    </header>
    <section class="cv-secao" aria-labelledby="cv-resumo">
      <h3 id="cv-resumo">Resumo</h3>
      <p>Engenheiro da Computação com pós-graduação em IA e Automação e pós em Big Data. Trabalho com IA generativa, agentes, automação e análise de dados.</p>
    </section>
    <section class="cv-secao" aria-labelledby="cv-formacao">
      <h3 id="cv-formacao">Formação</h3>
      <div>
        <div class="cv-item"><strong>Pós-graduação em IA e Automação</strong>, 2026<span class="local">Faculdade de Tecnologia Rocketseat, 360 h</span></div>
        <div class="cv-item"><strong>Pós-graduação em Big Data</strong>, 2021 a 2022<span class="local">Pós Descomplica</span></div>
        <div class="cv-item"><strong>Engenharia da Computação</strong>, 2016 a 2021<span class="local">Centro Universitário Estácio de Ribeirão Preto</span></div>
      </div>
    </section>
    <section class="cv-secao" aria-labelledby="cv-exp">
      <h3 id="cv-exp">Experiência</h3>
      <div>
        <div class="cv-item"><strong>Gerente Administrativo</strong>, 2017 até hoje<span class="local">Padrão Prático Postes de Concreto</span></div>
        <div class="cv-item"><strong>Operador de Máquina</strong>, 2015 a 2017<span class="local">Keiji Nissan</span></div>
        <div class="cv-item"><strong>Assistente Administrativo</strong>, 2011 a 2014<span class="local">Padrão Prático Postes de Concreto</span></div>
      </div>
    </section>
    <section class="cv-secao" aria-labelledby="cv-hab">
      <h3 id="cv-hab">Habilidades</h3>
      <p>Python, JavaScript, Java, MySQL, Git e GitHub. IA generativa, agentes e automação. Análise de dados e inteligência de negócios.</p>
    </section>
    <section class="cv-secao" aria-labelledby="cv-cursos">
      <h3 id="cv-cursos">Cursos</h3>
      <div>
        <div class="cv-item">Git e GitHub, Curso em Vídeo, 2022</div>
        <div class="cv-item">Python 3, Mundo 1, Curso em Vídeo, 2022 a 2023</div>
        <div class="cv-item">Desenvolvedor de App Android, SENAI-SP, 2017</div>
        <div class="cv-item">Programação em Java, SENAI-SP, 2017</div>
      </div>
    </section>
    <section class="cv-secao" aria-labelledby="cv-idiomas">
      <h3 id="cv-idiomas">Idiomas</h3>
      <p>Português (nativo). Inglês: <span class="pendente">[PENDENTE: nota do teste]</span></p>
    </section>
    <section class="cv-secao" aria-labelledby="cv-proj">
      <h3 id="cv-proj">Projetos</h3>
      <div>
        <div class="cv-item"><strong>Portfólio emanuelmaestre.com.br</strong>, 2026<span class="local">Site estático e bilíngue em Astro e TypeScript. Código aberto no GitHub.</span></div>
      </div>
    </section>
  </article>
  <p class="nota-wf">A página tem estilo próprio para impressão: sem cabeçalho, rodapé e botões, texto preto em fundo branco.</p>'''

# ---------------- Contato
contato = f'''  <div class="pagina-topo">
    <h1 class="titulo-pagina">Contato</h1>
    <p class="destaque">Para vagas, projetos ou uma conversa, me chame no WhatsApp ou mande um e-mail.</p>
  </div>
  <div class="contato-pagina">
    <section aria-label="WhatsApp e e-mail" data-contato>
      <div class="contato">
        {botoes_contato()}
      </div>
      <p class="contato-endereco"><span class="copiar-email">{EMAIL}</span><button class="botao-texto botao-copiar" type="button">{ic("copiar")}Copiar</button></p>
      <p class="status" role="status" aria-live="polite"></p>
      {alternativas()}
      <p class="nota-wf">No site, o WhatsApp abre https://wa.me/ com o número da variável TELEFONE_CONTATO e a mensagem "Olá, Emanuel. Vi seu portfólio e gostaria de conversar." O número não aparece escrito. O e-mail entra quando a caixa de entrada funcionar.</p>
    </section>
    <section class="contato-outros" aria-labelledby="t-outros">
      <h2 class="subtitulo" id="t-outros">Também estou aqui</h2>
      {PERFIS.replace('<li><a href="' + MAILTO + '" aria-label="E-mail">' + ic("email") + '</a></li>', '')}
      <p class="leitura">Ribeirão Preto, SP, Brasil</p>
    </section>
  </div>'''

# ---------------- Privacidade
privacidade = '''  <div class="pagina-topo">
    <h1 class="titulo-pagina">Privacidade</h1>
    <p class="cv-atualizado">Atualizada em 17/12/2026</p>
  </div>
  <div class="texto" style="margin-top: var(--e-6)">
    <h2 class="subtitulo">O que este site coleta</h2>
    <p>Nenhum dado pessoal. O site não tem formulário, cadastro nem login.</p>
    <h2 class="subtitulo">Estatísticas de visita</h2>
    <p>O site usa o Umami para contar visitas, páginas vistas, origem do acesso e tipo de aparelho. O Umami não usa cookies e não identifica quem visita.</p>
    <p class="nota-wf">Conferir a política do Umami antes de publicar e ajustar o texto ao que ela diz.</p>
    <h2 class="subtitulo">Hospedagem</h2>
    <p>O site fica na Vercel, que registra os acessos por motivos técnicos e de segurança.</p>
    <p class="nota-wf">Conferir a política da Vercel antes de publicar.</p>
    <h2 class="subtitulo">WhatsApp e e-mail</h2>
    <p>Quando você toca em "Chamar no WhatsApp" ou "Enviar e-mail", a conversa acontece nesses serviços e segue as regras deles. Uso o que você me enviar só para responder. Se quiser que eu apague nossas mensagens, é só pedir.</p>
    <h2 class="subtitulo">Com quem falar</h2>
    <p>Emanuel Maestre, pelo e-mail <a href="mailto:contato@emanuelmaestre.com.br">contato@emanuelmaestre.com.br</a>.</p>
  </div>'''

# ---------------- 404
random.seed(404)
pts = []
x = 0
while x <= 600:
    pts.append(f"{x} {12 + random.uniform(-10, 10):.1f}")
    x += 6
caminho_ruido = "M" + " L".join(pts)
erro = f'''  <section class="erro" aria-labelledby="t-erro">
    <p class="leitura">Erro 404</p>
    <h1 class="titulo-pagina" id="t-erro">Esta página não existe.</h1>
    <svg class="erro-onda" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true"><path d="{caminho_ruido}"/></svg>
    <div class="acoes">
      <a class="botao botao-cheio" href="index.html">Ir para o início</a>
      <a class="botao botao-contorno" href="projetos.html">Ver projetos</a>
    </div>
    <p class="nota-wf">O sinal fica em ruído: sem filtro e sem o ponto ciano do fim. Estático, sem animação.</p>
  </section>'''

paginas = {
    "index.html": ("Emanuel Maestre | Engenheiro da Computação, IA e Automação", "Portfólio de Emanuel Maestre, Engenheiro da Computação com pós em IA e Automação. Projetos, currículo e contato.", home, None),
    "projetos.html": ("Projetos | Emanuel Maestre", "Projetos de Emanuel Maestre, com estudos de caso.", projetos, None),
    "caso.html": ("Estudo de caso: este portfólio | Emanuel Maestre", "Como o portfólio emanuelmaestre.com.br foi pensado e construído.", caso, "projetos.html"),
    "sobre.html": ("Sobre | Emanuel Maestre", "Formação, experiência e habilidades de Emanuel Maestre.", sobre, None),
    "curriculo.html": ("Currículo | Emanuel Maestre", "Currículo de Emanuel Maestre, em HTML e PDF.", curriculo, None),
    "contato.html": ("Contato | Emanuel Maestre", "Fale com Emanuel Maestre pelo WhatsApp ou por e-mail.", contato, None),
    "privacidade.html": ("Privacidade | Emanuel Maestre", "Como este site trata dados.", privacidade, None),
    "404.html": ("Página não encontrada | Emanuel Maestre", "Esta página não existe.", erro, None),
}
SAIDA.mkdir(exist_ok=True)
for arquivo, (titulo, desc, corpo, menu) in paginas.items():
    (SAIDA / arquivo).write_text(montar(arquivo, titulo, desc, corpo, menu), encoding="utf-8")
    print("ok", arquivo)
