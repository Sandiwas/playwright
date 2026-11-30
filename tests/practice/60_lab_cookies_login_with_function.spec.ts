import { Browser, chromium, test, expect } from "@playwright/test";
const appUrl = "https://sdetqa.vercel.app/login_app";

async function getCookiesFromApp(browser: Browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(appUrl);

  await page.getByRole("textbox", { name: "Username" }).fill("admin");
  await page.getByRole("textbox", { name: "password" }).fill("admin123");

  await page.getByLabel("🍪 Cookie").check();

  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText("Dashboard Welcome", { exact: true })).toBeVisible();

  const cookies = await context.cookies();

  console.log("Cookies captured successfully.");

  return cookies;
}

test("Login using Saved Cookies", async ({ browser }) => {
  const saveCookies = await getCookiesFromApp(browser);

  const context = await browser.newContext();
  const page = await context.newPage();

  await context.addCookies(saveCookies);

  console.log("Cookies restored successfully.");

  await page.goto(appUrl);
  await expect(page.getByText("Dashboard Welcome", { exact: true })).toBeVisible();

  console.log("Login using cookies successful!");
});
