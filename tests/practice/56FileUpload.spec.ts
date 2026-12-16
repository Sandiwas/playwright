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
  await singleFileupload.setInputFiles("uploads/test.txt");
  await uploadSingleFile.click();
  await expect(uploadStatus).toHaveText(/Single file selected: test.txt/);

  await page.waitForTimeout(3000);

  //upload single file (.pdf)
  await singleFileupload.setInputFiles("uploads/BookAPI.json");
  await uploadSingleFile.click();
  await expect(uploadStatus).toHaveText(/Single file selected: BookAPI.json/);

  await page.waitForTimeout(5000);
});

test("upload using filechooser event", async ({ page }) => {
  const singleFileupload = page.locator("#singleFileInput");

  const uploadStatus = page.locator("#singleFileStatus");

  const [fileChooser] = await Promise.all([page.waitForEvent("filechooser"), singleFileupload.click()]);

  await fileChooser.setFiles("uploads/test.txt");

  await page.getByRole("button", {name: "Upload Single File",}).click();

  await expect(uploadStatus).toHaveText(/Single file selected: test.txt/);

    await page.waitForTimeout(5000);
});

test("upload using filechooser event - 2nd way", async ({ page }) => {
  const singleFileupload = page.locator("#singleFileInput");
  const uploadStatus = page.locator("#singleFileStatus");

  // Register filechooser event
  const fileChooserPromise = page.waitForEvent("filechooser");

// Yahan hum FileChooser object ko capture (receive) kar rahe hain.
// - fileChooserPromise → FileChooser event ka wait kar raha hai.
// - await → Event trigger hone ka wait karta hai.
// - fileChooser → Trigger hue event se mila FileChooser object store karta hai.


  // Click file input
  await singleFileupload.click();

  // Capture filechooser //FileChooser object ko receive ya store karna.
  const fileChooser = await fileChooserPromise;

  // Select file
  await fileChooser.setFiles("uploads/test.txt");

  // Click upload button
  await page.getByRole("button", {name: "Upload Single File",}).click();
  // Verify upload status
  await expect(uploadStatus).toHaveText(/Single file selected: test.txt/);
});


test("multiple files upload", async ({ page }) => {
  const multipleFileUpload = page.locator("#multipleFilesInput");
  const uploadMultipleFile = page.locator("button", { hasText: "Upload Multiple Files" });
  const updateStatus = page.locator("#multipleFilesStatus");

  await multipleFileUpload.setInputFiles(["uploads/test.txt", "uploads/BookAPI.json"]);
  await uploadMultipleFile.click();
  await expect(updateStatus).toContainText("test.txt");
  await expect(updateStatus).toContainText("BookAPI.json");
  await page.waitForTimeout(5000);
});



test("Upload file from memory", async ({ page }) => {
  await page.goto("https://sdetqa.vercel.app/autoplay/");

  // Locate file input
  const fileInput = page.locator("#singleFileInput");

  // Create and upload file from memory
  await fileInput.setInputFiles({
    name: "test.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Hello Playwright"),
  });

  // Click upload button
  await page.getByRole("button", {name: "Upload Single File",}).click();

  // Verify upload
  await expect(page.locator("#singleFileStatus")).toContainText("test.txt");
  await page.waitForTimeout(5000);
});