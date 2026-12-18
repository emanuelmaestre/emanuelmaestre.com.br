import { defineConfig, devices } from "@playwright/test";

// Testa o build pronto (pasta dist), servido pelo "astro preview".
// No CI usa o Chromium do Playwright; no Windows local, o Edge já instalado.
export default defineConfig({
  testDir: "testes/e2e",
  fullyParallel: true,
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
