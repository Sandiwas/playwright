import { test as base, Page } from "@playwright/test";

type Credentials = { email: string; password: string };
type Fixtures = {
  loggedInPage: Page;
  username: string;
  credentials: Credentials;
};

export const test = base.extend<Fixtures>({
  credentials: async ({}, use) => {
    await use({ email: "harrycode9@gmail.com", password: "admin@123" });
  },

  loggedInPage: async ({ page, credentials }, use) => {
    await page.goto("https://demowebshop.tricentis.com/login");
    await page.fill("#Email", credentials.email);
    await page.fill("#Password", credentials.password);
    await page.click("input[value='Log in']");
    await use(page);
  },

  username: async ({}, use) => {
    await use("sandip");
  },
});

export { expect } from "@playwright/test";
``