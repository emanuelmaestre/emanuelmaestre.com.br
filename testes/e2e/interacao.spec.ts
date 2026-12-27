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
  test.slow(); // abre as oito páginas em sequência; os 30 s do padrão não bastam com o computador ocupado
  const violacoes: string[] = [];
  page.on("console", (m) => {
    if (/content security policy/i.test(m.text())) violacoes.push(m.text());
  });
  for (const { caminho } of PAGINAS) await page.goto(caminho, { waitUntil: "networkidle" });
  expect(violacoes).toEqual([]);
});

test("abertura da Home aparece ao entrar e ao recarregar, mas não ao vir de dentro do site", async ({ page }) => {
  const abertura = page.locator("[data-loader]");
  await page.goto("/");
  await expect(abertura).toBeVisible();
  await page.keyboard.press("Shift");
  await expect(abertura).toHaveCount(0, { timeout: 4000 });
  await page.reload();
  await expect(abertura).toBeVisible();
  await page.goto("/projetos/");
  await page.locator("header .marca").first().click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveClass(/revelado/);
  await expect(page.locator("html")).not.toHaveClass(/com-loader/);
  await expect(abertura).toHaveCount(0, { timeout: 1500 });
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

test("card de contribuições: a entrada termina no calendário e o dia apontado aparece escrito", async ({ page }) => {
  // O total publicado no HTML, antes de a contagem começar.
  const total = (await (await page.request.get("/")).text()).match(/class="gh-resumo"[^>]*><strong[^>]*>(\d+)</)![1];
  await page.goto("/#github");
  const card = page.locator(".gh-card");
  await card.scrollIntoViewIfNeeded();
  await expect(card.locator("canvas")).toBeAttached();
  await expect(card).not.toHaveClass(/em-canvas/, { timeout: 15000 });
  await expect(card.locator(".gh-resumo strong")).toHaveText(total);
  const dia = card.locator(".gh-semana .gh-dia.n4").last();
  await dia.hover();
  await expect(card.locator("[data-gh-leitura]")).toHaveText((await dia.getAttribute("data-dia"))!);
  await expect(card).toHaveClass(/em-canvas/);
  await page.mouse.move(2, 2);
  await expect(card).not.toHaveClass(/em-canvas/);
});

test("Carreira: um card reúne empresas e cargos, sem os casos", async ({ page }) => {
  await page.goto("/#carreira");
  const empresas = page.locator(".trajetoria-empresa");
  await expect(empresas).toHaveCount(2);
  await expect(empresas.first().locator(".carreira-cargo")).toHaveText(["Gerente Administrativo", "Assistente Administrativo"]);
  await expect(empresas.last().locator(".carreira-cargo")).toHaveText(["Operador de Máquina"]);
  await expect(page.locator(".caso")).toHaveCount(0);
});

test("Carreira: o link de cada cargo abre os casos dele, com o STAR identificado", async ({ page }) => {
  await page.goto("/#carreira");
  await expect(page.locator(".botao-star")).toHaveCount(2);
  await page.getByRole("link", { name: /STAR.*1 caso.*Operador de Máquina/ }).click();
  await expect(page).toHaveURL(/\/casos\/#keiji-nissan$/);
  await expect(page.locator("#keiji-nissan h2")).toBeInViewport();
  await expect(page.locator(".caso-star")).toHaveCount(5);
  await expect(page.locator("#backups-nuvem dt span:last-child")).toHaveText(["Situação", "Tarefa", "Ação", "Resultado"]);
  await expect(page.locator("#atendimento-ia .caso-depois")).toContainText("80–130 contatos recebidos por dia");
  await page.getByRole("navigation", { name: "Lista de casos" }).getByRole("link").first().click();
  await expect(page.locator("#atendimento-ia h3")).toBeInViewport();
});

test("blocos abaixo da dobra aparecem ao rolar, e com menos movimento já estão visíveis", async ({ page }) => {
  await page.goto("/casos/");
  const ultimo = page.locator("#backups-nuvem");
  await expect(ultimo).toHaveCSS("opacity", "0");
  await ultimo.scrollIntoViewIfNeeded();
  await expect(ultimo).toHaveCSS("opacity", "1");
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.locator(".rodape .vai-aparecer")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(page.locator(".vai-aparecer")).toHaveCount(0);
});
