// Recette locale : Chromium (desktop + mobile émulé). Les tests n'appellent jamais le vrai SharePoint.
const { defineConfig, devices } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "test/e2e",
  timeout: 60_000,
  fullyParallel: true,
  reporter: [["list"], ["html", { open: "never", outputFolder: "recette/playwright-report" }]],
  use: { locale: "fr-FR", timezoneId: "Europe/Paris", screenshot: "only-on-failure" },
  projects: [
    { name: "pc", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
