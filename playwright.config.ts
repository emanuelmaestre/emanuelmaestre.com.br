import { defineConfig, devices } from "@playwright/test";

// Testa o build pronto (pasta dist), servido pelo "astro preview".
// No CI usa o Chromium do Playwright; no Windows local, o Edge já instalado.
export default defineConfig({
  testDir: "testes/e2e",
  fullyParallel: true,
  // Com quatro navegadores ao mesmo tempo, um teste de 6 s pode passar de 30 s.
  timeout: 60_000,
  // Neste computador, dois navegadores terminam antes de quatro e sem esperas estouradas.
  workers: process.env.CI ? undefined : 2,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://localhost:4323",
    ...devices["Desktop Chrome"],
    ...(process.env.CI ? {} : { channel: "msedge" }),
  },
  webServer: {
    command: "pnpm astro preview --port 4323",
    url: "http://localhost:4323",
    reuseExistingServer: !process.env.CI,
  },
});
