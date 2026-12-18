import { describe, expect, it } from "vitest";
import { readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { ROTAS, rota } from "../../src/i18n/rotas";

// Lista as rotas que existem em src/pages, no formato "/sobre/"
function rotasDasPaginas(): string[] {
  const raiz = join(import.meta.dirname, "../../src/pages");
  return (readdirSync(raiz, { recursive: true }) as string[])
    .filter((a) => a.endsWith(".astro") && !a.includes("[") && !a.startsWith("404"))
    .map((a) => "/" + relative(raiz, join(raiz, a)).replace(/\\/g, "/").replace(/(index)?\.astro$/, ""))
    .map((r) => (r.endsWith("/") ? r : `${r}/`));
}

describe("mapa de rotas PT e EN", () => {
  it("cada rota do mapa existe em src/pages, nos dois idiomas", () => {
    const existentes = rotasDasPaginas();
    for (const par of Object.values(ROTAS)) {
      expect(existentes).toContain(par.pt);
      expect(existentes).toContain(par.en);
    }
  });
  it("toda página de src/pages está no mapa", () => {
    const doMapa = Object.values(ROTAS).flatMap((p) => [p.pt, p.en]);
    for (const r of rotasDasPaginas()) expect(doMapa).toContain(r);
  });
  it("monta o endereço no idioma pedido", () => {
    expect(rota("projetos", "en")).toBe("/en/projects/");
  });
});
