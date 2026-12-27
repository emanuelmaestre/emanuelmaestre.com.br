import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { PAGINAS, TEMAS } from "./paginas";

for (const tema of TEMAS) {
  test.describe(`axe, tema ${tema}`, () => {
    test.use({ colorScheme: tema === "escuro" ? "dark" : "light" });
    for (const { caminho } of PAGINAS) {
      test(caminho, async ({ page }) => {
        test.setTimeout(60_000);
        await page.goto(caminho);
        // A abertura da Home cobre a página: espera ela sair
        await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 10_000 });
        // Espera as animações de entrada (finitas, fora as presas à rolagem) terminarem: no meio do fade o axe mede contraste com o texto semitransparente
        await page.evaluate(() =>
          Promise.all(document.getAnimations().filter((a) => a.timeline instanceof DocumentTimeline && a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))),
        );
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      });
    }
  });
}
