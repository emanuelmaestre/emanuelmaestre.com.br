/** Formata o telefone para exibição no PDF: +55 16 90000-0000. Recebe só dígitos ou com símbolos. */
export function formatarTelefone(telefone: string): string {
  const d = telefone.replace(/\D/g, "");
  if (d.startsWith("55") && (d.length === 12 || d.length === 13)) {
    const ddd = d.slice(2, 4);
    const resto = d.slice(4);
    const corte = resto.length - 4;
    return `+55 ${ddd} ${resto.slice(0, corte)}-${resto.slice(corte)}`;
  }
  return `+${d}`;
}
