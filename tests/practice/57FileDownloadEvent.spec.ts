import { test, expect } from "@playwright/test";
import fs from "fs";

test("File download", async ({ page }) => {
  await page.goto("https://sdetqa.vercel.app/autoplay/", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/autoplay/);
  await expect(page).toHaveTitle(/Automation/);

  const [download] = await Promise.all([page.waitForEvent("download"), page.locator("button", { hasText: "Download File" }).click()]);
  console.log(download.suggestedFilename());

  expect(download.suggestedFilename()).toContain("sample.txt");

  // save the file in the custom path
  //const downloadPath = "downloads/sample.txt"   // Staticc name (if you know the name)
  //const downloadPath="downloads/"+download.suggestedFilename() // Dynamic file name - appoach 1
  const downloadedFilepath = `udownloads/${download.suggestedFilename()}`;

  // save the file in the custom path
  await download.saveAs(downloadedFilepath);

  //Checking file exists
  const fileExists = fs.existsSync(downloadedFilepath);
  expect(fileExists).toBeTruthy();

  // delete the file/ clean up the file indei the folder
  if (fileExists) {
    fs.unlinkSync(downloadedFilepath);
  }

  await page.waitForTimeout(6000);
  await page.close();
});

//Approach 1- using our own browser context

test("Open PDF1", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://sdetqa.vercel.app/autoplay");
  await expect(page).toHaveURL(/autoplay/);

  /*
 It does two things simultaneously:
 1. Starts listening for a new page (tab/popup).
 2. Clicks the Open PDF button.\
 When both complete, it stores the newly opened page in pdfPage.
 */

  const [pdfPage] = await Promise.all([context.waitForEvent("page"), page.locator("button", { hasText: "Open PDF" }).click()]);

  expect(pdfPage).toBeTruthy();
  await page.waitForTimeout(5000);

  await context.close();
});

//Approach 2- using the default browser context provided by playwright
test("Open PDF", async ({ page }) => {
  await page.goto("https://sdetqa.vercel.app/autoplay");
  await expect(page).toHaveURL(/autoplay/);

  const [pdfPage] = await Promise.all([page.context().waitForEvent("page"), page.locator("button", { hasText: "Open PDF" }).click()]);
  expect(pdfPage).toBeTruthy();

  await page.waitForTimeout(5000);
  await pdfPage.close();
  await page.close();
});



//3 tests : serial mode (default) 1 browser -  3 context (playwright 3 tests me 1 browser create hoga
// (because uske sath 1 worker (menas 1 browser 1 worker )) and 3 context open hoga )



//3 tests : parallel mode me 3 browser - 3 workers -  ()

// Aur 3 tests parallel run ho rahe hain, toh normally:
// Worker 1 → Browser 1 → Test 1
// Worker 2 → Browser 2 → Test 2
// Worker 3 → Browser 3 → Test 3

// Aur 3 tests serial run ho rahe hain, toh normally:
// Worker 1 → Browser 1 → context -1  Test 1
// Worker 1 → Browser 1 → contest -2 Test 2 
// Worker 1 → Browser 1 → context -3  Test 3

// Execution flow:
// 1. 1 Worker start → Browser 1 launch hota hai.
// 2. Test 1 execute → Context 1 create hota hai.
// 3. Test 1 complete → Context 1 close hota hai.
// 4. Test 2 execute → Context 2 create hota hai.
// 5. Test 2 complete → Context 2 close hota hai.
// 6. Test 3 execute → Context 3 create hota hai.
// 7. Test 3 complete → Context 3 close hota hai.
// 8. Worker 1 finish → Browser 1 bhi close ho jata hai.
// Interview Notes:
// - Browser → Worker-scoped (same worker ke tests mein reuse).(serial me hi resue hoata he )
// - Context → Test-scoped (har test ke baad close).
// - Page → Test-scoped (har test ke baad close).