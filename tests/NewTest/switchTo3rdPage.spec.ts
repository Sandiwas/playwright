import { test, expect, Page } from "@playwright/test";

test("swaitch to 3rd tab", async ({ browser }) => {
  const context = await browser.newContext();
  const page1 = await context.newPage();
  const page2 = await context.newPage();
  const page3 = await context.newPage();
  const page4 = await context.newPage();
  const page5 = await context.newPage();

  await page1.goto("https://www.demoblaze.com/index.html");
  await page2.goto("https://demo.automationtesting.in/Frames.html");
  await page3.goto("https://www.worldometers.info/geography/flags-of-the-world/");
  await page4.goto("https://gotranscript.com/text-compare");
  await page5.goto("https://practice.expandtesting.com/dynamic-table");

  const pages: Page[] = context.pages();
  const thirdPage = pages[2];

  console.log(await thirdPage.title());

  await expect(thirdPage).toHaveTitle(/Worldometer/);
  await context.close();
});
