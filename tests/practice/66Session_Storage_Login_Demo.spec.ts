import { test, expect } from "@playwright/test";
import fs from "fs";

test("Login as a admin and check dashboard", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  const sessionStorageData = JSON.parse(fs.readFileSync("./storageData/admin_session_data.json", "utf-8"));

  await context.addInitScript((storage) => {
    for (const key in storage) {
      sessionStorage.setItem(key, storage[key]);
    }
  }, sessionStorageData);
  console.log("Session Storage restored successfully.");

  await page.goto("https://sdetqa.vercel.app/login_app", { waitUntil: "domcontentloaded" });

  await expect(page.getByText("Dashboard Welcome", { exact: true })).toBeVisible();
  await expect(page.locator("#displayUser")).toContainText("admin");

  console.log("Login as Admin successful using Session storage.");
});
