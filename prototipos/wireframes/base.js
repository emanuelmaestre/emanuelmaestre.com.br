// Comportamentos comuns das páginas. No site, cada parte vira um script pequeno do componente.
const raiz = document.documentElement;
const reduzir = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const sistemaEscuro = matchMedia("(prefers-color-scheme: dark)");
const ms = (nome) => parseFloat(getComputedStyle(raiz).getPropertyValue(nome)) || 0;

const sonda = document.createElement("span");
sonda.style.display = "none";
document.body.append(sonda);
const resolverCor = (token) => {
  sonda.style.color = `var(${token})`;
  return getComputedStyle(sonda).color;
};

// Tema: segue o sistema até a pessoa escolher; a escolha fica salva
const temaAtual = () => raiz.dataset.tema || (sistemaEscuro.matches ? "escuro" : "claro");
const botoesTema = document.querySelectorAll(".botao-tema");
const avisarTema = () => {
  const outro = temaAtual() === "escuro" ? "claro" : "escuro";
  botoesTema.forEach((b) => b.setAttribute("aria-label", `Mudar para o tema ${outro}`));
  document.dispatchEvent(new Event("tema"));
};
botoesTema.forEach((b) => b.addEventListener("click", () => {
  const novo = temaAtual() === "escuro" ? "claro" : "escuro";
  raiz.dataset.tema = novo;
  try { localStorage.setItem("tema", novo); } catch (_) {}
  avisarTema();
}));
sistemaEscuro.addEventListener("change", avisarTema);

// Cabeçalho: linha de separação depois que a página rola
const topo = document.querySelector(".topo");
if (topo) {
  const marcar = () => topo.classList.toggle("rolou", scrollY > 8);
  addEventListener("scroll", marcar, { passive: true });
  marcar();
}

// Menu do celular: <dialog> modal (foco preso e Esc vêm do navegador) com rolagem travada.
// O estado segue o atributo "open", que muda na hora em qualquer forma de fechar
// (Esc, botão, link); o evento "close" pode chegar atrasado ou não chegar.
const menu = document.getElementById("menu-movel");
const botaoMenu = document.querySelector(".botao-menu");
if (menu && botaoMenu) {
  const fechar = () => { if (menu.open) menu.close(); };
  botaoMenu.addEventListener("click", () => menu.showModal());
  new MutationObserver(() => {
    raiz.classList.toggle("menu-aberto", menu.open);
    botaoMenu.setAttribute("aria-expanded", String(menu.open));
    if (!menu.open) botaoMenu.focus();
  }).observe(menu, { attributes: true, attributeFilter: ["open"] });
  menu.querySelector(".fechar-menu").addEventListener("click", fechar);
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", fechar));
  matchMedia("(min-width: 861px)").addEventListener("change", (e) => { if (e.matches) fechar(); });
}

// Onda da Home: o ruído passa pelo filtro e sai como sinal limpo, em até 1,2 s
const canvas = document.querySelector(".abertura .onda");
if (canvas) {
  const ctx = canvas.getContext("2d");
  const passo = 3;
  let W = 0, H = 0, ruido = new Float32Array(0);
  let filtroX = -60, fase = 0, inicio = null, rodando = false, perturbacao = { x: 0, forca: 0 };
  let cores = {};
  const lerCores = () => { cores = { sinal: resolverCor("--cor-onda"), ruido: resolverCor("--cor-ruido"), ponto: resolverCor("--cor-ponto") }; };
  const limpo = (x) => Math.sin((x / Math.max(90, W / 4.5)) * Math.PI * 2 + fase);
  const quantoRuido = (x) => {
    let k = x > filtroX ? 1 : x > filtroX - 40 ? (x - (filtroX - 40)) / 40 : 0;
    if (perturbacao.forca > 0) {
      const d = (x - perturbacao.x) / 60;
      k = Math.max(k, perturbacao.forca * Math.exp(-d * d));
    }
    return k;
  };
  const sortear = () => { for (let i = 0; i < ruido.length; i++) ruido[i] = ruido[i] * 0.35 + (Math.random() * 2 - 1) * 0.65; };
  const traco = (de, ate, cor) => {
    const meio = H / 2, A = H * 0.32;
    ctx.beginPath();
    for (let x = de; x <= ate; x += passo) {
      const k = quantoRuido(x);
      const y = meio - A * limpo(x) * (1 - k * 0.7) - A * 1.05 * ruido[Math.round(x / passo)] * k;
      x === de ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = cor;
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.stroke();
  };
  const desenhar = () => {
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    const corte = Math.max(0, Math.min(W, Math.floor(filtroX / passo) * passo));
    if (corte > 0) traco(0, corte, cores.sinal);
    if (corte < W) traco(corte, W, cores.ruido);
    if (filtroX >= W) {
      const x = W - 6;
      ctx.fillStyle = cores.ponto;
      ctx.beginPath();
      ctx.arc(x, H / 2 - H * 0.32 * limpo(x) * (1 - quantoRuido(x) * 0.7), 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  const medir = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ruido = new Float32Array(Math.ceil(W / passo) + 2);
    if (filtroX < W) { sortear(); sortear(); }
    desenhar();
  };
  const duracao = ms("--dur-onda"), atraso = ms("--atraso-onda");
  const quadro = (t) => {
    if (inicio === null) inicio = t;
    sortear();
    if (filtroX < W + 60) {
      const p = Math.min(1, Math.max(0, (t - inicio - atraso) / duracao));
      const suave = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      filtroX = -60 + suave * (W + 120);
      fase = suave * 1.2;
    }
    if (perturbacao.forca > 0) {
      perturbacao.forca *= 0.93;
      if (perturbacao.forca < 0.02) perturbacao.forca = 0;
    }
    desenhar();
    if (filtroX < W + 60 || perturbacao.forca > 0) requestAnimationFrame(quadro);
    else rodando = false;
  };
  const animar = () => { if (!rodando) { rodando = true; requestAnimationFrame(quadro); } };
  lerCores();
  new ResizeObserver(medir).observe(canvas);
  document.addEventListener("tema", () => { lerCores(); desenhar(); });
  const fraco = (navigator.hardwareConcurrency || 4) <= 2 || navigator.connection?.saveData;
  if (reduzir() || fraco) { filtroX = Infinity; fase = 1.2; }
  else animar();
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    canvas.parentElement.addEventListener("pointermove", (e) => {
      if (reduzir() || filtroX < W) return;
      const r = canvas.getBoundingClientRect();
      if (e.clientY < r.top - 30 || e.clientY > r.bottom + 30) return;
      perturbacao = { x: e.clientX - r.left, forca: Math.min(1, perturbacao.forca + 0.35) };
      animar();
    });
  }
}

// Caminho do sinal: os trechos acendem quando o diagrama aparece
document.querySelectorAll(".caminho").forEach((c) => {
  new IntersectionObserver((entradas, obs) => {
    if (entradas[0].isIntersecting) { c.classList.add("visivel"); obs.disconnect(); }
  }, { threshold: 0.4 }).observe(c);
});

// Contato: WhatsApp, e-mail com saída alternativa e copiar endereço
document.querySelectorAll("[data-contato]").forEach((bloco) => {
  const status = bloco.querySelector(".status");
  const alternativas = bloco.querySelector(".alternativas");
  let tempo;
  const avisar = (tipo, texto) => {
    if (!status) return;
    const icone = tipo === "sucesso" ? "i-ok" : "i-alerta";
    status.className = `status ${tipo}`;
    status.innerHTML = `<svg class="icone" aria-hidden="true"><use href="#${icone}"/></svg><span>${texto}</span>`;
    clearTimeout(tempo);
    tempo = setTimeout(() => { status.textContent = ""; status.className = "status"; }, 5000);
  };
  bloco.querySelectorAll("[data-whatsapp]").forEach((a) => a.addEventListener("click", (e) => {
    if (a.getAttribute("href") === "#") {
      e.preventDefault();
      avisar("sucesso", "No site, este botão abre a conversa no WhatsApp com a mensagem pronta.");
    }
  }));
  bloco.querySelectorAll("[data-email]").forEach((a) => a.addEventListener("click", () => {
    if (!alternativas) return;
    let saiu = false;
    const marcar = () => { saiu = true; };
    addEventListener("blur", marcar, { once: true });
    document.addEventListener("visibilitychange", marcar, { once: true });
    addEventListener("pagehide", marcar, { once: true });
    setTimeout(() => {
      removeEventListener("blur", marcar);
      document.removeEventListener("visibilitychange", marcar);
      removeEventListener("pagehide", marcar);
      if (!saiu) alternativas.hidden = false;
    }, 1500);
  }));
  const copiar = bloco.querySelector(".botao-copiar");
  if (copiar) copiar.addEventListener("click", async () => {
    const alvo = bloco.querySelector(".copiar-email");
    try {
      await navigator.clipboard.writeText(alvo.textContent.trim());
      avisar("sucesso", "E-mail copiado.");
    } catch (_) {
      const faixa = document.createRange();
      faixa.selectNodeContents(alvo);
      getSelection().removeAllRanges();
      getSelection().addRange(faixa);
      avisar("falha", "Não deu para copiar. O endereço ficou selecionado: use Ctrl+C ou segure para copiar.");
    }
  });
});

// Notas do wireframe: mostrar ou esconder (só para a revisão)
const botaoNotas = document.querySelector(".alternar-notas");
if (botaoNotas) {
  const aplicar = (mostrar) => {
    raiz.classList.toggle("sem-notas", !mostrar);
    botaoNotas.setAttribute("aria-pressed", String(mostrar));
    botaoNotas.textContent = mostrar ? "Esconder notas" : "Mostrar notas";
    try { localStorage.setItem("notas", mostrar ? "1" : "0"); } catch (_) {}
  };
  aplicar(!raiz.classList.contains("sem-notas"));
  botaoNotas.addEventListener("click", () => aplicar(raiz.classList.contains("sem-notas")));
}

avisarTema();
