// Tema: segue o sistema até a pessoa escolher; a escolha fica salva.
// A leitura inicial (antes da primeira pintura) está no <head> do layout.
const raiz = document.documentElement;
const sistemaEscuro = matchMedia("(prefers-color-scheme: dark)");
const temaAtual = () => raiz.dataset.tema || (sistemaEscuro.matches ? "escuro" : "claro");
const botoes = document.querySelectorAll<HTMLButtonElement>(".botao-tema");

const avisar = () => {
  const escuro = temaAtual() === "escuro";
  botoes.forEach((b) => b.setAttribute("aria-label", (escuro ? b.dataset.rotuloClaro : b.dataset.rotuloEscuro) ?? ""));
  document.dispatchEvent(new Event("tema"));
};

botoes.forEach((b) =>
  b.addEventListener("click", () => {
    const novo = temaAtual() === "escuro" ? "claro" : "escuro";
    raiz.dataset.tema = novo;
    try {
      localStorage.setItem("tema", novo);
    } catch {}
    avisar();
  }),
);
sistemaEscuro.addEventListener("change", avisar);
avisar();

export {};
