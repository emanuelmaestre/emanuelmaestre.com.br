// Marcador de dado que falta: [PENDENTE] ou [PENDENTE: o que falta].
const MARCADOR = /\[PENDENTE(?::[^\]]*)?\]/g;

/** Devolve cada marcador encontrado no texto, sem repetir. */
export function acharPendentes(texto: string): string[] {
  return [...new Set(texto.match(MARCADOR) ?? [])];
}

export function escaparHtml(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Escapa o texto e envolve cada marcador num <span class="pendente">. */
export function marcarPendente(texto: string): string {
  return escaparHtml(texto).replace(MARCADOR, (m) => `<span class="pendente">${m}</span>`);
}
