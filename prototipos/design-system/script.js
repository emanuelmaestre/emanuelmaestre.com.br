const raiz = document.documentElement;
const reduzir = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const sistemaEscuro = matchMedia("(prefers-color-scheme: dark)");

// Resolve um token de cor para rgb, inclusive os escritos com light-dark()
const sonda = document.createElement("span");
sonda.style.display = "none";
document.body.append(sonda);
const resolverCor = (token) => {
  sonda.style.color = `var(${token})`;
  return getComputedStyle(sonda).color;
};
const paraNumeros = (cor) => (cor.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
const paraHex = (cor) => "#" + paraNumeros(cor).map((n) => Math.round(n).toString(16).padStart(2, "0")).join("").toUpperCase();
const luminancia = (cor) => {
  const [r, g, b] = paraNumeros(cor).map((v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [x, y] = [luminancia(a), luminancia(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

// Tema
const temaAtual = () => raiz.dataset.tema || (sistemaEscuro.matches ? "escuro" : "claro");
const botaoTema = document.querySelector(".botao-tema");
const avisarTema = () => {
  const outro = temaAtual() === "escuro" ? "claro" : "escuro";
  botaoTema?.setAttribute("aria-label", `Mudar para o tema ${outro}`);
  document.dispatchEvent(new Event("tema"));
};
botaoTema?.addEventListener("click", () => {
  const novo = temaAtual() === "escuro" ? "claro" : "escuro";
  raiz.dataset.tema = novo;
  try { localStorage.setItem("tema", novo); } catch (_) {}
  avisarTema();
});
sistemaEscuro.addEventListener("change", avisarTema);

// Amostras de cor com contraste medido no tema atual
const medirAmostras = () => {
  document.querySelectorAll("[data-cor]").forEach((li) => {
    const token = li.dataset.cor;
    const cor = resolverCor(token);
    li.querySelector(".amostra").style.background = `var(${token})`;
    let info = li.querySelector(".medida-cor");
    if (!info) {
      info = document.createElement("span");
      info.className = "medida-cor";
      li.append(info);
    }
    const minimo = Number(li.dataset.minimo || 4.5);
    const num = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
    info.textContent = paraHex(cor);
    if (li.dataset.sobre || li.dataset.texto) {
      const outra = resolverCor(li.dataset.sobre || li.dataset.texto);
      const valor = contraste(cor, outra);
      const linha = document.createElement("span");
      linha.className = valor >= minimo ? "passa" : "falha";
      linha.textContent = `Contraste ${num(valor)}:1, mínimo ${num(minimo)}`;
      info.append(linha);
    }
  });
};
medirAmostras();
document.addEventListener("tema", medirAmostras);

// Onda: ruído atravessa o filtro e sai como sinal limpo
const canvas = document.querySelector(".onda");
if (canvas) {
  const ctx = canvas.getContext("2d");
  const passo = 3;
  let W = 0, H = 0, ruido = new Float32Array(0);
  let filtroX = -60, fase = 0, inicio = null, rodando = false;
  let perturbacao = { x: 0, forca: 0 };
  let cores = {};
  const lerCores = () => { cores = { sinal: resolverCor("--cor-onda"), ruido: resolverCor("--cor-ruido"), ponto: resolverCor("--cor-ponto") }; };

  const limpo = (x) => Math.sin((x / Math.max(110, W / 5.5)) * Math.PI * 2 + fase);
  const quantoRuido = (x) => {
    let k = x > filtroX ? 1 : x > filtroX - 50 ? (x - (filtroX - 50)) / 50 : 0;
    if (perturbacao.forca > 0) {
      const d = (x - perturbacao.x) / 70;
      k = Math.max(k, perturbacao.forca * Math.exp(-d * d));
    }
    return k;
  };
  const sortear = () => { for (let i = 0; i < ruido.length; i++) ruido[i] = ruido[i] * 0.35 + (Math.random() * 2 - 1) * 0.65; };
  const traco = (de, ate, cor) => {
    const meio = H / 2, A = H * 0.3;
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
    if (filtroX > -60 && filtroX < W + 60) {
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = cores.ruido;
      ctx.fillRect(Math.round(filtroX), 0, 1, H);
      ctx.globalAlpha = 1;
    }
    if (filtroX >= W) {
      const x = W - 6;
      ctx.fillStyle = cores.ponto;
      ctx.beginPath();
      ctx.arc(x, H / 2 - H * 0.3 * limpo(x) * (1 - quantoRuido(x) * 0.7), 5, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  const medir = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ruido = new Float32Array(Math.ceil(W / passo) + 2);
    desenhar();
  };
  const quadro = (t) => {
    if (inicio === null) inicio = t;
    sortear();
    if (filtroX < W + 60) {
      const p = Math.min(1, Math.max(0, (t - inicio - 200) / 1000));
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
  const comecar = () => {
    lerCores();
    // Movimento reduzido, economia de dados ou aparelho fraco: sinal já limpo
    const fraco = (navigator.hardwareConcurrency || 4) <= 2 || navigator.connection?.saveData;
    if (reduzir() || fraco) { filtroX = Infinity; fase = 1.2; desenhar(); return; }
    filtroX = -60; inicio = null;
    sortear();
    animar();
  };

  // Antes de começar, a onda aparece como ruído
  lerCores();
  for (let i = 0; i < 3; i++) sortear();
  new ResizeObserver(() => { medir(); if (inicio === null && filtroX < 0) { sortear(); sortear(); desenhar(); } }).observe(canvas);
  document.addEventListener("tema", () => { lerCores(); desenhar(); });
  // Só começa quando a onda aparece na tela
  new IntersectionObserver((entradas, obs) => {
    if (entradas[0].isIntersecting) { comecar(); obs.disconnect(); }
  }, { threshold: 0.5 }).observe(canvas);
  document.querySelector('[data-repetir="onda"]')?.addEventListener("click", comecar);
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    canvas.parentElement.addEventListener("pointermove", (e) => {
      if (reduzir() || filtroX < W) return;
      const r = canvas.getBoundingClientRect();
      if (e.clientY < r.top - 40 || e.clientY > r.bottom + 20) return;
      perturbacao = { x: e.clientX - r.left, forca: Math.min(1, perturbacao.forca + 0.35) };
      animar();
    });
  }
}

// Caminho do sinal
const caminho = document.getElementById("caminho-demo");
if (caminho) {
  const acender = () => caminho.classList.add("visivel");
  new IntersectionObserver((entradas, obs) => {
    if (entradas[0].isIntersecting) { acender(); obs.disconnect(); }
  }, { threshold: 0.4 }).observe(caminho);
  document.querySelector('[data-repetir="caminho"]')?.addEventListener("click", () => {
    caminho.classList.remove("visivel");
    void caminho.offsetWidth;
    requestAnimationFrame(acender);
  });
}

// Contato
const contato = document.getElementById("contato-demo");
if (contato) {
  const status = contato.querySelector(".status");
  const alternativas = contato.querySelector(".alternativas");
  const endereco = contato.querySelector(".copiar-email").textContent.trim();
  let tempoStatus;
  const avisar = (tipo, texto) => {
    const icone = tipo === "sucesso" ? "i-ok" : "i-alerta";
    status.className = `status ${tipo}`;
    status.innerHTML = `<svg class="icone" aria-hidden="true"><use href="#${icone}"/></svg><span>${texto}</span>`;
    clearTimeout(tempoStatus);
    tempoStatus = setTimeout(() => { status.textContent = ""; status.className = "status"; }, 5000);
  };

  // WhatsApp: no site, o href vem pronto do build (https://wa.me/<número>?text=<mensagem>)
  contato.querySelector("[data-whatsapp]").addEventListener("click", (e) => {
    if (e.currentTarget.getAttribute("href") === "#") {
      e.preventDefault();
      avisar("sucesso", "No site, este botão abre a conversa com a mensagem pronta.");
    }
  });

  // E-mail: o mailto abre o app padrão. Se a página não perder o foco, nenhum app abriu.
  contato.querySelector("[data-email]").addEventListener("click", () => {
    let saiu = false;
    const marcarSaida = () => { saiu = true; };
    window.addEventListener("blur", marcarSaida, { once: true });
    document.addEventListener("visibilitychange", marcarSaida, { once: true });
    window.addEventListener("pagehide", marcarSaida, { once: true });
    setTimeout(() => {
      window.removeEventListener("blur", marcarSaida);
      document.removeEventListener("visibilitychange", marcarSaida);
      window.removeEventListener("pagehide", marcarSaida);
      if (!saiu) alternativas.hidden = false;
    }, 1500);
  });

  contato.querySelector(".botao-copiar").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(endereco);
      avisar("sucesso", "E-mail copiado.");
    } catch (_) {
      const faixa = document.createRange();
      faixa.selectNodeContents(contato.querySelector(".copiar-email"));
      getSelection().removeAllRanges();
      getSelection().addRange(faixa);
      avisar("falha", "Não deu para copiar. O endereço ficou selecionado: use Ctrl+C ou segure para copiar.");
    }
  });
}

avisarTema();
