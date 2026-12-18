import { describe, expect, it } from "vitest";
import { formatarTelefone } from "../../src/lib/telefone";

describe("telefone no PDF", () => {
  it("formata celular brasileiro", () => {
    expect(formatarTelefone("5511900000000")).toBe("+55 11 90000-0000");
  });
  it("formata fixo brasileiro", () => {
    expect(formatarTelefone("+55 (11) 3000-0000")).toBe("+55 11 3000-0000");
  });
  it("deixa outros países só com o +", () => {
    expect(formatarTelefone("14155550000")).toBe("+14155550000");
  });
});
