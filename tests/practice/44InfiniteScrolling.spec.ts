import { test } from "@playwright/test";

test("Infinite scrolling", async ({ page }) => {
  await page.goto("https://infinite-scroll.com/demo/full-page/", { waitUntil: "domcontentloaded" });

  let previousHeight = 0;

  while (true) {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    await page.waitForTimeout(3000);
    // const currentHeight = await page.evaluate(() => window.scrollY);
    const currentHeight = await page.evaluate(() => document.body.scrollHeight);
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

// https://www.qapractice.com/flight-booking-scenarios
// https://blazedemo.com/index.php
// https://infinite-scroll.com/demo/full-page/
