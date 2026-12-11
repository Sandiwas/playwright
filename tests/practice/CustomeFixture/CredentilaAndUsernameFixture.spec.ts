import { expect, test } from "./CredentilaAndUsernameFixture";

test.describe.configure({ mode: "serial" });

test.describe("custome fixture group", () => {

  test("get cridential ", async ({ credentials }) => {
    console.log("email : ", credentials.email);
    console.log("password : ", credentials.password);
  });

  test("get appUrl ", async ({ appURL }) => {
    console.log("App url is : ", appURL);
  });

  test("broweser page fixture ", async ({ browserPage }) => {
    await expect(browserPage).toHaveTitle(/Playwright/);
    console.log("Boroser Test passed ");
  });
});
