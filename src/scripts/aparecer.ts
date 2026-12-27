// Aparecer ao rolar: cada bloco abaixo da dobra sobe um pouco e ganha opacidade quando entra na tela, uma vez.
// Ficam de fora as partes com entrada própria: abertura, Sobre, montanhas, peças no computador e Habilidades.
// Sem JavaScript ou com "menos movimento", tudo já está visível. O topo das páginas entra por CSS (base.css).
const ALVOS = [
  ".resto .titulo-secao", ".gh-card", ".trajetoria-empresa", ".all",
  ".lista-projetos > *", ".casos-indice li", ".casos-grupo > .trajetoria-marca", ".caso", ".caso-star > div", ".casos-fim",
  ".cv > header", ".cv-secao", ".priv-resumo", ".priv-item", ".priv-contato",
  ".rodape-grade > div", ".rodape-links > div",
];

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  if (matchMedia("(width < 1000px)").matches) ALVOS.push(".peca");
  const blocos = [...document.querySelectorAll<HTMLElement>(ALVOS.join())].filter((b) => b.getBoundingClientRect().top > innerHeight);
  const vigia = new IntersectionObserver((avisos) => {
    avisos.filter((a) => a.isIntersecting).forEach(({ target }, i) => {
      vigia.unobserve(target);
      target.animate([{ opacity: 0, translate: "0 32px" }, { opacity: 1, translate: "0 0" }], { duration: 1100, delay: Math.min(i, 5) * 110, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", fill: "backwards" });
      target.classList.remove("vai-aparecer");
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  for (const b of blocos) { b.classList.add("vai-aparecer"); vigia.observe(b); }
}
export {};
