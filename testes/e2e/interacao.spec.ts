import { expect, test } from "@playwright/test";
import { PAGINAS } from "./paginas";

test("menu do celular abre, prende o foco e fecha com Esc", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/projetos/");
  const botao = page.getByRole("button", { name: "Abrir menu" });
  await botao.click();
  await expect(page.locator("#menu-movel")).toHaveAttribute("open", "");
  await expect(page.getByRole("button", { name: "Fechar menu" })).toBeFocused();
  await expect(botao).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.locator("#menu-movel")).not.toHaveAttribute("open", "");
  await expect(botao).toBeFocused();
  await expect(page.locator("html")).not.toHaveClass(/menu-aberto/);
});

test("tema muda e fica salvo depois de recarregar", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/projetos/");
  await page.locator(".topo .botao-tema").click();
  await expect(page.locator("html")).toHaveAttribute("data-tema", "escuro");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-tema", "escuro");
});

test("seletor de idioma leva à mesma página no outro idioma", async ({ page }) => {
  await page.goto("/projetos/");
  await page.locator(".topo").getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/projects\/$/);
  await page.locator(".topo").getByRole("link", { name: "Português" }).click();
  await expect(page).toHaveURL(/\/projetos\/$/);
});

test("os PDFs do currículo existem", async ({ request }) => {
  for (const pdf of ["/Emanuel-Maestre-Curriculo.pdf", "/Emanuel-Maestre-Resume.pdf"]) {
    const r = await request.get(pdf);
    expect(r.status(), pdf).toBe(200);
    expect(r.headers()["content-type"]).toContain("pdf");
  }
});

test("o telefone aparece só dentro do link do WhatsApp", async ({ page }) => {
  const telefone = process.env.TELEFONE_CONTATO?.replace(/\D/g, "");
  test.skip(!telefone, "sem TELEFONE_CONTATO neste build");
  for (const { caminho } of PAGINAS) {
    await page.goto(caminho);
    const texto = (await page.locator("body").innerText()).replace(/\D/g, "");
    expect(texto, caminho).not.toContain(telefone!.slice(-8));
  }
  await page.goto("/");
  await expect(page.locator(".rodape-contato a[data-umami-event='abrir-whatsapp']")).toHaveAttribute("href", new RegExp(`^https://wa\\.me/${telefone}\\?text=`));
});

test("nenhuma página quebra a CSP", async ({ page }) => {
  const violacoes: string[] = [];
  page.on("console", (m) => {
    if (/content security policy/i.test(m.text())) violacoes.push(m.text());
  });
  for (const { caminho } of PAGINAS) await page.goto(caminho, { waitUntil: "networkidle" });
  expect(violacoes).toEqual([]);
});

test("abertura da Home aparece uma vez por visita e pode ser pulada", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-loader]")).toBeVisible();
  await page.keyboard.press("Shift");
  await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 2500 });
  await page.reload();
  await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 1000 });
});

test("menu da Home abre, tira o resto da página do foco e fecha com Esc", async ({ page }) => {
  await page.goto("/#sobre");
  const botao = page.locator("[data-menu]");
  await botao.click();
  await expect(botao).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("main")).toHaveAttribute("inert", "");
  await expect(page.locator("#menu-inicio").getByRole("link", { name: "Projetos" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
  await expect(botao).toBeFocused();
  await expect(page.locator("main")).not.toHaveAttribute("inert", "");
});
