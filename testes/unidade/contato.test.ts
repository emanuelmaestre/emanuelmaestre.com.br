import { describe, expect, it } from "vitest";
import { linkEmail, linkWhatsapp } from "../../src/lib/contato";

describe("links de contato", () => {
  it("monta o link do WhatsApp só com dígitos e a mensagem codificada", () => {
    expect(linkWhatsapp("+55 (11) 90000-0000", "Olá, Emanuel.")).toBe("https://wa.me/5511900000000?text=Ol%C3%A1%2C%20Emanuel.");
  });
  it("recusa número curto demais", () => {
    expect(() => linkWhatsapp("123", "oi")).toThrow();
  });
  it("monta o mailto com assunto", () => {
    expect(linkEmail("Contato pelo portfólio")).toBe("mailto:contato@emanuelmaestre.com.br?subject=Contato%20pelo%20portf%C3%B3lio");
  });
});
