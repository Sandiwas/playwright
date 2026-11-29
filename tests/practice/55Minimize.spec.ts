import { test, expect } from "@playwright/test";

test("Minimize Demo test ", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
await page.goto("https://www.google.com/");

  const client = await page.context().newCDPSession(page);
  const { windowId } = await client.send("Browser.getWindowForTarget");
  await client.send("Browser.setWindowBounds", { windowId, bounds: { windowState: "minimized" } });
  
 console.log("windowId : ", windowId);
  await page.waitForTimeout(6000);


});
