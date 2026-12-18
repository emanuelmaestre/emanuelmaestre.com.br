const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Menu do celular
const botaoMenu = document.querySelector(".botao-menu");
const menu = document.getElementById("menu");
if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", () => {
    const aberto = botaoMenu.getAttribute("aria-expanded") === "true";
    botaoMenu.setAttribute("aria-expanded", String(!aberto));
    menu.toggleAttribute("data-aberto", !aberto);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.hasAttribute("data-aberto")) {
      botaoMenu.setAttribute("aria-expanded", "false");
      menu.removeAttribute("data-aberto");
      botaoMenu.focus();
    }
  });
}

// Onda: começa como ruído e um filtro a atravessa, deixando o sinal limpo.
const canvas = document.querySelector(".onda");
if (canvas) {
  const ctx = canvas.getContext("2d");
  const cores = getComputedStyle(document.documentElement);
  const corSinal = cores.getPropertyValue("--sinal").trim();
  const corRuido = cores.getPropertyValue("--prata").trim();
  const corPonto = cores.getPropertyValue("--ciano").trim();
  const passo = 3;
  let W = 0, H = 0, ruido = new Float32Array(0);
  let filtroX = reduzir ? Infinity : -60;
  let fase = 0;
  let inicio = null;
  let perturbacao = { x: 0, forca: 0 };
  let rodando = false;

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

  const limpo = (x) => {
    const comprimento = Math.max(110, W / 5.5);
    return Math.sin((x / comprimento) * Math.PI * 2 + fase);
  };

  // Quanto ruído existe em cada ponto (0 = limpo, 1 = só ruído)
  const quantoRuido = (x) => {
    let k = 0;
    if (x > filtroX) k = 1;
    else if (x > filtroX - 50) k = (x - (filtroX - 50)) / 50;
    if (perturbacao.forca > 0) {
      const d = (x - perturbacao.x) / 70;
      k = Math.max(k, perturbacao.forca * Math.exp(-d * d));
    }
    return k;
  };

  const sortearRuido = () => {
    for (let i = 0; i < ruido.length; i++) ruido[i] = ruido[i] * 0.35 + (Math.random() * 2 - 1) * 0.65;
  };

  const traco = (de, ate, cor) => {
    const meio = H / 2;
    const A = H * 0.3;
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
    if (corte > 0) traco(0, corte, corSinal);
    if (corte < W) traco(corte, W, corRuido);
    if (filtroX > -60 && filtroX < W + 60) {
      ctx.fillStyle = corRuido;
      ctx.globalAlpha = 0.5;
      ctx.fillRect(Math.round(filtroX), 0, 1, H);
      ctx.globalAlpha = 1;
    }
    if (filtroX >= W) {
      const x = W - 6;
      const y = H / 2 - H * 0.3 * limpo(x) * (1 - quantoRuido(x) * 0.7);
      ctx.fillStyle = corPonto;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const quadro = (t) => {
    if (inicio === null) inicio = t;
    const decorrido = t - inicio;
    sortearRuido();
    if (filtroX < W + 60) {
      const p = Math.min(1, Math.max(0, (decorrido - 350) / 1700));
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

  const animar = () => {
    if (rodando) return;
    rodando = true;
    requestAnimationFrame(quadro);
  };

  new ResizeObserver(medir).observe(canvas);
  if (!reduzir) {
    sortearRuido();
    animar();
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      canvas.parentElement.addEventListener("pointermove", (e) => {
        if (filtroX < W) return;
        const r = canvas.getBoundingClientRect();
        if (e.clientY < r.top - 40 || e.clientY > r.bottom + 20) return;
        perturbacao = { x: e.clientX - r.left, forca: Math.min(1, perturbacao.forca + 0.35) };
        animar();
      });
    }
  }
}

// Caminho do estudo de caso acende quando entra na tela
const caminhos = document.querySelectorAll(".caminho");
if (caminhos.length) {
  if (reduzir || !("IntersectionObserver" in window)) {
    caminhos.forEach((c) => c.classList.add("visivel"));
  } else {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visivel");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    caminhos.forEach((c) => obs.observe(c));
  }
}
