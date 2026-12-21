// Visor dos casos da Carreira: abre o STAR do cartão clicado e navega entre os casos do mesmo cargo.
const visor = document.querySelector<HTMLDialogElement>("[data-caso-visor]");
if (visor) {
  const cartoes = [...document.querySelectorAll<HTMLButtonElement>("[data-caso]")];
  const conteudo = visor.querySelector<HTMLElement>("[data-conteudo]")!;
  const contexto = visor.querySelector<HTMLElement>("[data-contexto]")!;
  const pos = visor.querySelector<HTMLElement>("[data-pos]")!;
  let grupo: HTMLButtonElement[] = [];
  let atual = 0;
  let origem: HTMLButtonElement | null = null;

  const mostrar = (n: number) => {
    atual = (n + grupo.length) % grupo.length;
    const cartao = grupo[atual];
    const modelo = document.querySelector<HTMLTemplateElement>(`template[data-caso-template="${cartao.dataset.caso}"]`);
    if (!modelo) return;
    conteudo.replaceChildren(modelo.content.cloneNode(true));
    contexto.textContent = cartao.dataset.contexto ?? "";
    pos.textContent = `${atual + 1} / ${grupo.length}`;
    conteudo.classList.remove("entra");
    void conteudo.offsetWidth;
    conteudo.classList.add("entra");
    conteudo.scrollTop = 0;
  };

  for (const cartao of cartoes) {
    cartao.addEventListener("click", () => {
      grupo = cartoes.filter((c) => c.dataset.cargo === cartao.dataset.cargo);
      origem = cartao;
      mostrar(grupo.indexOf(cartao));
      visor.showModal();
    });
  }
  visor.querySelector("[data-fechar]")?.addEventListener("click", () => visor.close());
  visor.querySelector("[data-ant]")?.addEventListener("click", () => mostrar(atual - 1));
  visor.querySelector("[data-prox]")?.addEventListener("click", () => mostrar(atual + 1));
  visor.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") mostrar(atual + 1);
    if (e.key === "ArrowLeft") mostrar(atual - 1);
  });
  visor.addEventListener("click", (e) => { if (e.target === visor) visor.close(); });
  visor.addEventListener("close", () => origem?.focus());
}
export {};
