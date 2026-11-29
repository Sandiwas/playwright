import { test, devices, webkit } from "@playwright/test";

test("Emulation and simulation test take gloabl broser ", async ({ browser }) => {
  const context = await browser.newContext({ ...devices["iPhone 7"] });
  const page = await context.newPage();
  await page.goto("https://www.google.com/");
  await page.waitForTimeout(3000);
});

test("Emulation and simulation test take set browser on test ", async () => {
  const browser = await webkit.launch();
  const context = await browser.newContext({ ...devices["iPhone 7"] });
  const page = await context.newPage();
  await page.goto("https://www.google.com/");
  await page.waitForTimeout(3000);
});

// We are using Emulator setup from playwright.config.ts file.
/*
{
      name: 'Mobile Safari',
      use: { ...devices['iPhone 15'] },
    }
*/

test("Emulation and simulation test global level", async ({ page }) => {
  await page.goto("https://www.google.com/");
  await page.waitForTimeout(3000);
});
