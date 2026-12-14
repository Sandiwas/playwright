import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://www.wikipedia.org/");
  await expect(page.getByText("Wikipedia", { exact: true })).toBeVisible();
});

test("Infinite scrolling", async ({ page }) => {
  await page.goto("https://www.booksbykilo.in/new-books?pricerange=201to500");

  let previousHeight = 0;

  while (true) {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    await page.waitForTimeout(8000);

    const currentHeight = await page.evaluate(() => window.scrollY);

    if (previousHeight === currentHeight) {
      console.log("==============================");
      console.log(`Previous height: ${previousHeight}`);
      console.log(`Current height: ${currentHeight}`);
      break;
    }

    console.log("==============================");

    console.log(`Previous height: ${previousHeight}`);
    console.log(`Current height: ${currentHeight}`);

    previousHeight = currentHeight;
  }

  console.log("You reached End of the page.....");
});