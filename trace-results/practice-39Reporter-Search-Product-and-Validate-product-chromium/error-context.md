# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practice\39Reporter.spec.ts >> Search Product and Validate product
- Location: tests\practice\39Reporter.spec.ts:19:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('h2 a').first()
Expected substring: "laptop1"
Received string:    "14.1-inch Laptop"
Timeout: 5000ms

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('h2 a').first()
    13 × locator resolved to <a href="/141-inch-laptop">14.1-inch Laptop</a>
       - unexpected value "14.1-inch Laptop"

```

```yaml
- link "14.1-inch Laptop":
  - /url: /141-inch-laptop
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test.describe.configure({mode : 'serial'})
  4  | 
  5  | test.beforeEach("Launch Application", async ({ page }) => {
  6  |   await page.goto("https://demowebshop.tricentis.com/login", { waitUntil: "domcontentloaded" });
  7  | });
  8  | 
  9  | test("validate logo", async ({ page }) => {
  10 |   await expect(page.getByAltText("Tricentis Demo Web Shop")).toBeVisible();
  11 | });
  12 | 
  13 | test("validate title", async ({ page }) => {
  14 |  // console.log(await page.title());
  15 | 
  16 |   await expect(page).toHaveTitle("Demo Web Shop. Login");
  17 | });
  18 | 
  19 | test("Search Product and Validate product", async ({ page }) => {
  20 |   await expect(page).toHaveTitle("Demo Web Shop. Login");
  21 |   await page.locator(".search-box-text").fill("laptop", { timeout: 6000 });
  22 |   await page.locator("input[value='Search']").click();
> 23 |   await expect(page.locator("h2 a").nth(0)).toContainText("laptop1", { ignoreCase: true });
     |                                             ^ Error: expect(locator).toContainText(expected) failed
  24 | });
  25 | 
  26 | 
  27 | 
  28 | 
  29 | 
  30 | 
  31 | 
  32 | 
  33 | 
  34 | 
  35 | 
  36 | 
  37 | 
  38 | 
  39 | 
  40 | // npx playwright test --headed
  41 | // npx playwright test --debug
  42 | // npx playwright test --grep "@sanity"
  43 | // npx playwright test --project=chromium
  44 | // npx playwright test --workers=4
  45 | // npx playwright test --retries=2
  46 | // npx playwright test --reporter=html
  47 | // npx playwright test --trace=on
  48 | // npx playwright test --timeout=00
  49 | 
  50 | // --browser;
  51 | // --config;
  52 | // --debug;
  53 | // --forbid - only;
  54 | // --grep;
  55 | // --headed;
  56 | // --list;
  57 | // --max - failures;
  58 | // --project;
  59 | // --reporter;
  60 | // --repeat - each;
  61 | // --retries;
  62 | // --shard;
  63 | // --timeout;
  64 | // --trace;
  65 | // --ui;
  66 | // --workers;
  67 | 
  68 | // playwright.config.ts;
  69 | 
  70 | // TypeScript;
  71 | // export default defineConfig({
  72 | //   reporter: "html",
  73 | //   workers: 4,
  74 | //   retries: 2,
  75 | // });
```