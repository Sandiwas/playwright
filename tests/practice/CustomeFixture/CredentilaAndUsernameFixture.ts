import { test as base, expect, Page } from "@playwright/test";

type Fixtures = { appURL: string; browserPage: Page; credentials: { email: string; password: string } };

export const test = base.extend<Fixtures>({
  appURL: async ({}, use) => {
    await use("https://playwright.dev");
  },
  browserPage: async ({ page, appURL }, use) => {
    await page.goto(appURL);
    await use(page);
  },
  credentials: async ({}, use) => {
    await use({ email: "harrycode9@gmail.com", password: "admin@123" });
  },
});

export { expect } from "@playwright/test";
