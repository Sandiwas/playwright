import { test, expect } from "@playwright/test";

test.beforeEach("launch application", async ({ page }) => {
  await page.goto("https://sdetqa.vercel.app/autoplay/", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/autoplay/);
});
test.afterEach("closing the browser", async ({ page }) => {
  await page.close();
});

test("single file upload", async ({ page }) => {
  const singleFileupload = page.locator("#singleFileInput");
  const uploadSingleFile = page.locator("button", { hasText: "Upload Single File" });
  const uploadStatus = page.locator("#singleFileStatus");

  //upload single file (.txt)
  await singleFileupload.setInputFiles("uploads/text.txt");
  await uploadSingleFile.click();
  await expect(uploadStatus).toHaveText(/Single file selected: text.txt/);

  await page.waitForTimeout(3000);

  //upload single file (.pdf)
  await singleFileupload.setInputFiles("uploads/BookAPI.json");
  await uploadSingleFile.click();
  await expect(uploadStatus).toHaveText(/Single file selected: BookAPI.json/);

  await page.waitForTimeout(5000);
});

test("multiple files upload", async ({ page }) => {
  const multipleFileUpload = page.locator("#multipleFilesInput");
  const uploadMultipleFile = page.locator("button", { hasText: "Upload Multiple Files" });
  const updateStatus = page.locator("#multipleFilesStatus");

  await multipleFileUpload.setInputFiles(["uploads/text.txt", "uploads/BookAPI.json"]);
  await uploadMultipleFile.click();
  await expect(updateStatus).toContainText("text.txt");
  await expect(updateStatus).toContainText("BookAPI.json");
  await page.waitForTimeout(5000);
});
