import {expect, test } from "@playwright/test";

//test.describe.configure({ mode: "parallel" });

test("Login as admin and check dashboard", async ({ browser }) => {
  const context = await browser.newContext({ storageState: "./storageData/localStorageAdmin.json" });
  const page = await context.newPage();

  await page.goto("https://sdetqa.vercel.app/login_app");

  const dashboard = page.locator("text=Dashboard Welcome");
  await expect(dashboard).toBeVisible();
  await expect(page.locator("#displayUser")).toContainText("admin");
  await expect(dashboard).toBeVisible();

  await context.close();
});

test("Login as User and check dashboard", async ({ browser }) => {
  // console.log("Browser connected:", browser.isConnected());
  // console.log("Existing contexts:", browser.contexts().length);

  const context = await browser.newContext({ storageState: "./storageData/localStorageUser.json" });
  const page = await context.newPage();

  await page.goto("https://sdetqa.vercel.app/login_app");

  const dashboard = page.locator("text=Dashboard Welcome");
  await expect(page.locator("#displayUser")).toContainText("testuser");
  await expect(dashboard).toBeVisible();

  await context.close();
  // console.log("After context close:", browser.contexts().length);
  // console.log("Browser still connected:", browser.isConnected());
});
