import { chromium, test } from "@playwright/test";

async function saveAdminStorage(usename: string, password: string, filePath: string) {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Login
  await page.goto("https://sdetqa.vercel.app/login_app");

  await page.getByRole("textbox", { name: "Username" }).fill(usename);
  await page.getByRole("textbox", { name: "Password" }).fill(password);

  // Select storage option
  // await page.getByLabel("🍪 Cookie").check(); // for Cookie storage
  await page.getByLabel("💾 Local").check(); // For local storage

  await page.getByRole("button", { name: "Login" }).click();
  await page.waitForSelector("text=Dashboard Welcome", { state: "visible" });

  await context.storageState({ path: filePath });

  console.log("Local file successfully genereated");

  await browser.close();
}

async function saveUsertorage(usename: string, password: string, filePath: string) {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Login
  await page.goto("https://sdetqa.vercel.app/login_app");

  await page.getByRole("textbox", { name: "Username" }).fill(usename);
  await page.getByRole("textbox", { name: "Password" }).fill(password);

  // Select storage option
  //await page.getByLabel("🍪 Cookie").check(); // for Cookie storage
  await page.getByLabel("💾 Local").check(); // For local storage

  await page.getByRole("button", { name: "Login" }).click();
  await page.waitForSelector("text=Dashboard Welcome", { state: "visible" });

  await context.storageState({ path: filePath });

  console.log("Local file successfully genereated");

  await browser.close();
}

// saveLocalStorage("admin", "admin123", "./storageData/localData.json");
// saveCooieStorage("admin", "admin123", "./storageData/CookiesData.json");

await saveAdminStorage("admin", "admin123", "./storageData/localStorageAdmin.json");
await saveUsertorage("testuser", "testuser123", "./storageData/localStorageUser.json");

// waitForSelector() → String selector leta hai.
// locator.waitFor() → Locator object par kaam karta hai.
// Modern Playwright me expect(locator).toBeVisible() prefer kiya jata hai. ✅
