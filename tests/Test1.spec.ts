import { test, expect } from "@playwright/test";
import { SignUpPage } from "./pages/SignUpPage.js";
import { HomePage } from "./pages/HomePage.js";
import { CartPage } from "./pages/CartPage.js";
import { LoginPage } from "./pages/LoginPage.js";

test.describe.configure({ mode: "serial" });

test.describe("Demoblaze Tests", () => {
  const baseUrl = "https://www.demoblaze.com/index.html";
  const testProduct = "Iphone 6 32gb";
  const testPassword = "Test@123";
  let signedUpUser: { username: string; password: string } | undefined;

  test.beforeEach("launcha application", async ({ page }) => {
    await page.goto(baseUrl);
  });
  test.afterEach("closedPage", async ({ page }) => {
    await page.close();
  });

  test("User can sign up with a new account", async ({ page }) => {
    const signUpPage = new SignUpPage(page);

    signedUpUser = { username: `pavan_${Date.now()}`, password: testPassword };

    const alertmessage = await signUpPage.signUp(signedUpUser.username, signedUpUser.password);
    expect(alertmessage).toContain("Sign up successful");

    await page.waitForTimeout(3000);
  });

  test("User can login , add a product to cart and verify it ", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.login(signedUpUser!.username, signedUpUser!.password); //non-null asserting operator
    await page.waitForTimeout(2000);

    await homePage.addToCardProduct(testProduct);
    await page.waitForTimeout(1000);

    await homePage.navigateToCartPage();
    await page.waitForTimeout(1000);

    await cartPage.waitForCartToLoad();
    const isProductInCart = await cartPage.isProductInCart(testProduct);
    expect(isProductInCart).toBe(true);
  });

  //Assignment: Add a test case to remove a product from the cart and verify that it has been removed successfully.
  test("User can remove product from cart", async ({ page }) => {
    expect(signedUpUser).toBeDefined();
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.login(signedUpUser!.username, signedUpUser!.password);
    await page.waitForTimeout(2000);

    await homePage.addToCardProduct(testProduct);
    await page.waitForTimeout(1000);

    await homePage.navigateToCartPage();
    await cartPage.waitForCartToLoad();
    let isProductInCart = await cartPage.isProductInCart(testProduct);
    expect(isProductInCart).toBeTruthy();
    if (isProductInCart) {
      await cartPage.removeProductFromCart(testProduct);
      await page.waitForTimeout(5000);
    }

    //verify that the product has been removed from the cart
    isProductInCart = await cartPage.isProductInCart(testProduct);
    expect(isProductInCart).not.toBe(true);
    await page.close();
  });
});
