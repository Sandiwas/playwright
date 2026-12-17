import { test as base, expect } from "@playwright/test";

import { CartPage } from "../tests/pages/CartPage";
import { HomePage } from "../tests/pages/HomePage";
import { LoginPage } from "../tests/pages/LoginPage";
import { SignUpPage } from "../tests/pages/SignUpPage";

type MyFixtures = {
  cartPage: CartPage;
  homePage: HomePage;
  loginPage: LoginPage;
  signUpPage: SignUpPage;
};

export const test = base.extend<MyFixtures>({
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },
});

export { expect };
