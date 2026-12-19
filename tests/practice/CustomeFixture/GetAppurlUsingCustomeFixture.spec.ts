
import { test, expect } from "./AppURLFixture";

test("get site url using custome fixture", async ({ page, appUrl }) => {
  await page.goto(appUrl);
  expect(page).toHaveURL(/playwright/);
  console.log( page.url());
  
});
