
import { test, devices, webkit } from "@playwright/test";

// 1. Uses browser fixture from Playwright configuration
test("Mobile emulation using browser fixture", async ({ browser }) => {
  const context = await browser.newContext({ ...devices["iPhone 7"] });
  const page = await context.newPage();

  await page.goto("https://www.google.com/");
  await page.waitForTimeout(3000);

  await context.close();
});

// 2. Launches WebKit browser explicitly
test("Mobile emulation using explicitly launched WebKit browser", async () => {
  const browser = await webkit.launch();
  const context = await browser.newContext({ ...devices["iPhone 7"] });
  const page = await context.newPage();

  await page.goto("https://www.google.com/");
  await page.waitForTimeout(3000);

  await browser.close();
});

// 3. Uses mobile emulation configured in playwright.config.ts
test("Mobile emulation using project configuration", async ({ page }) => {
  await page.goto("https://www.google.com/");
  await page.waitForTimeout(3000);
});