import { test, expect } from "@playwright/test";
test.use({ viewport: { width: 1080, height: 720 }, headless: false });
test("browser option in context text", async ({ browser }) => {
  const context = await browser.newContext({
    colorScheme: "dark",
    permissions: ["notifications", "geolocation", "microphone"],
    viewport: { width: 1280, height: 1080 },
    locale: "en-IN",
    timezoneId: "Asia/Kolkata",
    geolocation: { latitude: 17.3843, longitude: 78.4583 },
    ignoreHTTPSErrors: true,
  });

  const page = await context.newPage();
  await page.goto("https://www.google.com/");
  //await page.goto("https://expired.badssl.com/");
  await page.waitForTimeout(5000);
});

//Page Level Settings

test("page option demo", async ({ page }) => {
  await page.setViewportSize({ width: 1080, height: 720 });
  // Navigate
  await page.goto("https://www.google.com/");
  await page.waitForTimeout(5000);
});

/* 
import { defineConfig } from '@playwright/test';

export default defineConfig({

  use: {
    browserName: 'chromium',
    headless: false,
    viewport: null,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',

    locale: 'en-IN',
    timezoneId: 'Asia/Kolkata',
    ignoreHTTPSErrors: true
  }
 */
