import { expect, test } from "./LoginFixture";

test.describe.configure({ mode: "serial" });

test.describe("Custome Fixture Demo", () => {

    test("verify successful login ", async ({ loggedInPage }) => {
    const userEmail = loggedInPage.getByText("harrycode9@gmail.com");
    await expect(userEmail).toBeVisible();
  });

  test("use multiple fixtures ", async ({ loggedInPage, credentials, username }) => {
    const userEmail = loggedInPage.getByText("harrycode9@gmail.com");
    console.log("User:", username);
    console.log("Email:", credentials.email);
    console.log("Email:", credentials.password);
    await expect(loggedInPage).toHaveURL(/demowebshop\.tricentis\.com/);
    await expect(loggedInPage.locator("a[href='/logout']")).toBeVisible();
  });
});
