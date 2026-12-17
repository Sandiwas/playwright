import { chromium } from "@playwright/test";
import fs from "fs";

async function saveStorage(username: string, password: string) {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  // Login
  await page.goto("https://sdetqa.vercel.app/login_app");
  await page.getByRole("textbox", { name: "Username" }).fill(username);
  await page.getByRole("textbox", { name: "Password" }).fill(password);
  // Select Session Storage option
  await page.getByLabel("⏳ Session").check();

  // Click Login
  await page.getByRole("button", { name: "Login" }).click();

  await page.waitForSelector("text=Dashboard Welcome", { state: "visible" });

  // Read all Session Storage data
  const sessionStorageData = await page.evaluate(() => {
    return { ...sessionStorage};
  });

  // Save Session Storage to file
  fs.writeFileSync("./storageData/admin_session_data.json", JSON.stringify(sessionStorageData, null, 2));
  await browser.close();
}

await saveStorage("admin", "admin123");
