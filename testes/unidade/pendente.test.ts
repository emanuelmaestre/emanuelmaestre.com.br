import { describe, expect, it } from "vitest";
import { acharPendentes, marcarPendente } from "../../src/lib/pendente";

describe("marcador [PENDENTE]", () => {
  it("acha o marcador simples e o com descrição, sem repetir", () => {
    const html = "<p>[PENDENTE]</p><p>[PENDENTE: foto]</p><p>[PENDENTE: foto]</p>";
    expect(acharPendentes(html)).toEqual(["[PENDENTE]", "[PENDENTE: foto]"]);
  });
  it("não acha nada em texto completo", () => {
    expect(acharPendentes("Engenheiro da Computação")).toEqual([]);
  });
  it("escapa o texto e destaca só o marcador", () => {
    expect(marcarPendente("<b> [PENDENTE: nota]")).toBe('&lt;b&gt; <span class="pendente">[PENDENTE: nota]</span>');
  });
});
