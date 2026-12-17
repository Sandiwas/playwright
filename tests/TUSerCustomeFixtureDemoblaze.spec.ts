import { test, expect } from "../fixture/customFixtures";

test.describe.configure({ mode: "serial" });

test.describe("Demoblaze Tests", () => {
  const baseUrl = "https://www.demoblaze.com/index.html";
  const testProduct = "Samsung galaxy s6";
  const testPassword = "[Credentials]";

  let signedUpUser:
    | {
        username: string;
        password: string;
      }
    | undefined;

  test.beforeEach("Launch application", async ({ page }) => {
    await page.goto(baseUrl);
  });

  // Test 1: Sign Up
  test("User can sign up with a new account", async ({ signUpPage, page }) => {
    signedUpUser = {
      username: `pavan_${Date.now()}`,
      password: testPassword,
    };

    const alertmessage = await signUpPage.signUp(signedUpUser.username, signedUpUser.password);

    expect(alertmessage).toContain("Sign up successful");

    await page.waitForTimeout(3000);
  });

  // Test 2: Login, add product and verify cart
  test("User can login, add product to cart and verify it", async ({ loginPage, homePage, cartPage, page }) => {
    await loginPage.navigateToLoginPage();

    await loginPage.login(signedUpUser!.username, signedUpUser!.password);

    await page.waitForTimeout(2000);

    await homePage.addToCardProduct(testProduct);

    await page.waitForTimeout(1000);

    await homePage.navigateToCartPage();

    await cartPage.waitForCartToLoad();

    const isProductInCart = await cartPage.isProductInCart(testProduct);

    expect(isProductInCart).toBe(true);
  });

  // Test 3: Remove product from cart
  test("User can remove product from cart", async ({ loginPage, homePage, cartPage, page }) => {
    expect(signedUpUser).toBeDefined();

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
    }

    isProductInCart = await cartPage.isProductInCart(testProduct);

    expect(isProductInCart).toBe(false);
  });
});
