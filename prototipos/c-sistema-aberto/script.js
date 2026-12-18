// Menu do celular
const botaoMenu = document.querySelector(".botao-menu");
const menu = document.getElementById("menu");
if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", () => {
    const aberto = botaoMenu.getAttribute("aria-expanded") === "true";
    botaoMenu.setAttribute("aria-expanded", String(!aberto));
    menu.toggleAttribute("data-aberto", !aberto);
  });
}

// Métricas reais medidas pelo navegador
let lcp = null;
let cls = 0;
try {
  new PerformanceObserver((lista) => {
    const entradas = lista.getEntries();
    lcp = entradas[entradas.length - 1].startTime;
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((lista) => {
    for (const e of lista.getEntries()) if (!e.hadRecentInput) cls += e.value;
  }).observe({ type: "layout-shift", buffered: true });
} catch (_) { /* navegador sem suporte: fica "não disponível" */ }

const formatar = {
  tempo: (ms) => ms == null ? "não disponível" : ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} s`,
  kb: (bytes) => `${Math.max(1, Math.round(bytes / 1024)).toLocaleString("pt-BR")} KB`,
};

const preencherMetricas = () => {
  const nav = performance.getEntriesByType("navigation")[0];
  const recursos = performance.getEntriesByType("resource");
  const peso = (e) => e.transferSize || e.encodedBodySize || 0;
  const total = recursos.reduce((s, e) => s + peso(e), nav ? peso(nav) : 0);
  const js = recursos.filter((e) => e.initiatorType === "script" || /\.m?js(\?|$)/.test(e.name));
  const valores = {
    dom: formatar.tempo(nav ? nav.domContentLoadedEventEnd : null),
    lcp: formatar.tempo(lcp),
    cls: lcp == null && cls === 0 ? "não disponível" : cls.toLocaleString("pt-BR", { maximumFractionDigits: 3 }),
    arquivos: `${recursos.length + 1} (${formatar.kb(total)})`,
    js: formatar.kb(js.reduce((s, e) => s + peso(e), 0)),
  };
  document.querySelectorAll("[data-metrica]").forEach((dd) => { dd.textContent = valores[dd.dataset.metrica]; });
};

// Etiquetas de tipografia ao lado dos títulos
const etiquetas = [...document.querySelectorAll(".com-token")].map((el) => {
  const span = document.createElement("span");
  span.className = "token";
  span.setAttribute("aria-hidden", "true");
  el.insertAdjacentElement("afterend", span);
  return [el, span];
});
const preencherEtiquetas = () => {
  for (const [el, span] of etiquetas) {
    const c = getComputedStyle(el);
    const largura = Math.round(parseFloat(c.fontStretch));
    span.textContent = `Archivo ${c.fontWeight}, ${Math.round(parseFloat(c.fontSize))} px, largura ${largura}%`;
  }
};

// Botão "Ver por dentro"
const botao = document.querySelector(".inspetor-botao");
const painel = document.getElementById("painel");
const alternar = (abrir) => {
  document.body.classList.toggle("inspetor", abrir);
  botao.setAttribute("aria-expanded", String(abrir));
  botao.textContent = abrir ? "Fechar" : "Ver por dentro";
  painel.hidden = !abrir;
  if (abrir) {
    preencherMetricas();
    preencherEtiquetas();
  }
};
botao.addEventListener("click", () => alternar(botao.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (botao.getAttribute("aria-expanded") === "true") { alternar(false); botao.focus(); }
  if (menu && menu.hasAttribute("data-aberto")) {
    botaoMenu.setAttribute("aria-expanded", "false");
    menu.removeAttribute("data-aberto");
    botaoMenu.focus();
  }
});
const nome = document.getElementById("nome");
if (nome) nome.addEventListener("transitionend", (e) => { if (e.propertyName === "font-stretch") preencherEtiquetas(); });
window.addEventListener("resize", () => { if (document.body.classList.contains("inspetor")) preencherEtiquetas(); });
