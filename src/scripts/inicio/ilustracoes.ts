// Recorta as 30 ilustrações do Emanuel (src/assets/inicio/ilustracoes.svg) pelo nome. Roda só no build.
import folha from "../../assets/inicio/ilustracoes.svg?raw";

const mapa = new Map<string, string>();
for (const bloco of folha.split(/<g transform="translate\([\d. ]+\) scale\(1\.4\)">/).slice(1)) {
  const miolo = bloco.slice(0, bloco.search(/<\/g><text /));
  const part = miolo.match(/data-part="([^"]+)" id="sheet-([^"]+)"/)!;
  const nome = part[2].slice(0, -part[1].length - 1);
  mapa.set(nome, miolo.replace(/ id="[^"]*"/g, ""));
}

export function ilustracao(nome: string): string {
  const svg = mapa.get(nome);
  if (!svg) throw new Error(`Ilustração "${nome}" não existe. Há: ${[...mapa.keys()].join(", ")}`);
  return svg;
}
