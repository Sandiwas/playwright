import { test, expect } from "@playwright/test";
import fs from "fs";

test("login with user and check dashbord", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  const getSeesionData = JSON.parse(fs.readFileSync("./storageData/user_session_data.json", "utf-8"));
  const sessionData = await context.addInitScript((storage) => {
    for (const key in storage) {
      sessionStorage.setItem(key, storage[key]);
    }
  }, getSeesionData);

  await page.goto("https://sdetqa.vercel.app/login_app");
  await expect(page.getByText("Dashboard Welcome", { exact: true })).toBeVisible();
  await expect(page.locator("#displayUser")).toContainText("testuser");

  console.log("Login as Test User successful using Session storage.");

  // Close both contexts

  await context.close();
});

