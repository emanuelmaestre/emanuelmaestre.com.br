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

// Cota que mede a largura real do nome
const nome = document.getElementById("nome");
const valor = document.getElementById("cota-valor");
const medida = document.querySelector(".medida");
if (nome && valor && medida) {
  const medir = () => {
    const faixa = document.createRange();
    faixa.selectNodeContents(nome);
    const largura = faixa.getBoundingClientRect().width;
    medida.style.setProperty("--larg", `${largura}px`);
    valor.textContent = `${Math.round(largura).toLocaleString("pt-BR")} px`;
  };
  new ResizeObserver(medir).observe(nome);
  document.fonts?.ready.then(medir);
}

// Diagrama desenhado quando entra na tela
const diagrama = document.querySelector(".diagrama");
if (diagrama) {
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduzir || !("IntersectionObserver" in window)) {
    diagrama.classList.add("visivel");
  } else {
    const obs = new IntersectionObserver((entradas) => {
      if (entradas.some((e) => e.isIntersecting)) {
        diagrama.classList.add("visivel");
        obs.disconnect();
      }
    }, { threshold: 0.25 });
    obs.observe(diagrama);
  }
}
