import { expect, test } from "@playwright/test";
import { LARGURAS, PAGINAS, TEMAS } from "./paginas";

// Seção 19: sem rolagem lateral, um título principal e alvos de toque de 44 px
for (const tema of TEMAS) {
  for (const largura of LARGURAS) {
    test.describe(`${largura} px, tema ${tema}`, () => {
      test.use({ viewport: { width: largura, height: 800 }, colorScheme: tema === "escuro" ? "dark" : "light" });
      for (const { caminho, lang } of PAGINAS) {
        test(caminho, async ({ page }) => {
          await page.goto(caminho);
          await expect(page.locator("html")).toHaveAttribute("lang", lang);
          await expect(page.locator("h1")).toHaveCount(1);
          const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
          expect(sobra, "rolagem lateral").toBe(0);
          const pequenos = await page.evaluate(() =>
            [...document.querySelectorAll<HTMLElement>("header a, header button, main a, main button, footer a")]
              .filter((e) => {
                const r = e.getBoundingClientRect();
                const inline = getComputedStyle(e).display === "inline";
                return r.width > 0 && r.height > 0 && r.height < 43.9 && !inline && !e.closest("p, dd, .cv-item");
              })
              .map((e) => `${e.textContent?.trim() || e.getAttribute("aria-label")}: ${Math.round(e.getBoundingClientRect().height)} px`),
          );
          expect(pequenos, "alvos menores que 44 px").toEqual([]);
        });
      }
    });
  }
}
