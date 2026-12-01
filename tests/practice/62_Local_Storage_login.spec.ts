import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

test("Login as admin and check dashboard", async ({ browser }) => {
  const context = await browser.newContext({ storageState: "./storageData/CookiesDataUser.json" });
  const page = await context.newPage();

  await page.goto("https://sdetqa.vercel.app/login_app");

  const dashboard = page.locator("text=Dashboard Welcome");
  await expect(page.locator("#displayUser")).toBeVisible();
  await expect(dashboard).toBeVisible();
});
