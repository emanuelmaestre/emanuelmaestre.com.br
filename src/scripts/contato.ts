// Contato: e-mail com saída alternativa (Gmail e Outlook na web) e botão de copiar o endereço.
document.querySelectorAll<HTMLElement>("[data-contato]").forEach((bloco) => {
  const status = bloco.querySelector<HTMLElement>(".status");
  const alternativas = bloco.querySelector<HTMLElement>(".alternativas");
  let tempo: ReturnType<typeof setTimeout> | undefined;

  const avisar = (tipo: "sucesso" | "falha", texto: string) => {
    if (!status) return;
    status.className = `status ${tipo}`;
    status.innerHTML = `<svg class="icone" aria-hidden="true"><use href="#${tipo === "sucesso" ? "i-ok" : "i-alerta"}"/></svg><span></span>`;
    status.querySelector("span")!.textContent = texto;
    clearTimeout(tempo);
    tempo = setTimeout(() => {
      status.textContent = "";
      status.className = "status";
    }, 2600);
  };

  // Se nenhum app de e-mail abrir em 1,5 s (a página não perde o foco), mostra as alternativas
  bloco.querySelectorAll("[data-email]").forEach((a) =>
    a.addEventListener("click", () => {
      if (!alternativas) return;
      let saiu = false;
      const marcar = () => {
        saiu = true;
      };
      addEventListener("blur", marcar, { once: true });
      document.addEventListener("visibilitychange", marcar, { once: true });
      addEventListener("pagehide", marcar, { once: true });
      setTimeout(() => {
        removeEventListener("blur", marcar);
        document.removeEventListener("visibilitychange", marcar);
        removeEventListener("pagehide", marcar);
        if (!saiu) alternativas.hidden = false;
      }, 1500);
    }),
  );

  const copiar = bloco.querySelector<HTMLButtonElement>(".botao-copiar");
  copiar?.addEventListener("click", async () => {
    const alvo = bloco.querySelector<HTMLElement>(".copiar-email");
    const texto = copiar.dataset.copiar ?? alvo?.textContent?.trim() ?? "";
    try {
      await navigator.clipboard.writeText(texto);
      avisar("sucesso", copiar.dataset.msgCopiado ?? "");
      // Toque curto no celular, para confirmar sem precisar olhar
      if (matchMedia("(hover: none)").matches) navigator.vibrate?.(12);
    } catch {
      if (alvo) {
        const faixa = document.createRange();
        faixa.selectNodeContents(alvo);
        getSelection()?.removeAllRanges();
        getSelection()?.addRange(faixa);
      }
      avisar("falha", `${copiar.dataset.msgFalha ?? ""} ${texto}`.trim());
    }
  });
});

export {};
