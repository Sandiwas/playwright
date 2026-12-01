import { chromium, expect } from "@playwright/test";
import fs from "fs";

async function saveSessionStorageForUser() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://sdetqa.vercel.app/login_app", { waitUntil: "domcontentloaded" });

  await page.getByRole("textbox", { name: "Username" }).fill("testuser1");
  await page.getByRole("textbox", { name: "Password" }).fill("testuser123");
  await page.getByRole("radio", { name: "⏳ Session" }).check();

  await page.getByRole("button", { name: "Login" }).click({ force: true });
  
  await page.waitForSelector("#displayUser");

  await page.waitForSelector("text=Dashboard Welcome",{state : "visible"});
  await expect(page.locator("#displayUser")).toBeVisible();

  const sessionData = await page.evaluate(() => {
    return sessionStorage;
  });

  fs.writeFileSync("./storageData/user_session_data.json", JSON.stringify(sessionData, null, 2));
 console.log("Session file save successful ");
  await context.close();
 
  
}

await saveSessionStorageForUser();
