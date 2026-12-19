// Currículo: no computador abre o PDF numa janela com o botão de baixar; no celular abre o PDF direto (o leitor do aparelho já permite baixar).
const visor = document.querySelector<HTMLDialogElement>("[data-cv-visor]");
const quadro = visor?.querySelector<HTMLIFrameElement>("iframe");
const telaGrande = matchMedia("(min-width: 768px)");
document.querySelectorAll<HTMLAnchorElement>("[data-cv-abrir]").forEach((a) =>
  a.addEventListener("click", (e) => {
    if (!visor || !quadro || !telaGrande.matches) return;
    e.preventDefault();
    if (!quadro.src) quadro.src = quadro.dataset.src ?? a.href;
    visor.showModal();
  }),
);
visor?.querySelector("[data-cv-fechar]")?.addEventListener("click", () => visor.close());
visor?.addEventListener("click", (e) => { if (e.target === visor) visor.close(); });
export {};
