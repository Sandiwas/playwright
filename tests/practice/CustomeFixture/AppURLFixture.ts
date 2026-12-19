import { test as base, expect } from "@playwright/test";

type MyFixture = { appUrl: string };

export const test = base.extend<MyFixture>({
  appUrl: async ({}, use) => {
    await use("https://playwright.dev/");
  },
});

export { expect };
