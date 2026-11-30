import { test, expect, chromium } from "@playwright/test";
import fs from "fs";

test.describe.configure({ mode: "serial" });

const cookieFile = "./storageData/cookies.data.json";
const appUrl = "https://sdetqa.vercel.app/login_app";

test("Login and save cookies", async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(appUrl, { waitUntil: "domcontentloaded" });
  await page.waitForLoadState("load");

  await page.getByRole("textbox", { name: "Username" }).fill("admin");
  await page.getByRole("textbox", { name: "password" }).fill("admin123");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText("Dashboard Welcome", { exact: true })).toBeVisible();

  const cookies = await context.cookies();

  fs.writeFileSync(cookieFile, JSON.stringify(cookies, null, 2));

  console.log("cookies save successfully");
  await page.waitForTimeout(5000);
});

test("login with save cookies", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  const saveCookiles = JSON.parse(fs.readFileSync(cookieFile, "utf-8"));
  await context.addCookies(saveCookiles);

  await page.goto(appUrl);
  // No providing any login credentials
  await expect(page.getByText("Dashboard Welcome", { exact: true })).toBeVisible();

  await page.waitForTimeout(5000);
});

/*
Test 1:
Open browser → Login → Save Cookies

Test 2:
Open new browser → Load Cookies → Verify automatic login

 | Part              | Purpose                                                   |
| ------------------ | --------------------------------------------------------- |
| fs                 | Node.js File System module                                |
| writeFileSync()    | Writes data to a file synchronously                       |
| cookieFile         | File path where cookies are saved                         |
| cookies            | JavaScript object/array containing cookie data            |
| JSON.stringify()   | Converts the object to a JSON string                      |
| null               | Includes all object properties (no custom filtering)      |
| 2                  | Formats the JSON with 2-space indentation for readability |



*/
