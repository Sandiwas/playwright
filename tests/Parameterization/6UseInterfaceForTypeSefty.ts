import { test, expect } from "@playwright/test";

// Define Interface
interface LoginData {
  email: string;
  password: string;
  validity: boolean;
}

// Array of Objects
const loginData: LoginData[] = [
  {
    email: "user1@gmail.com",
    password: "test123",
    validity: true,
  },
  {
    email: "user2@gmail.com",
    password: "test456",
    validity: false,
  },
];

// Generate Tests
for (const { email, password, validity } of loginData) {
  test(`Login test for ${email}`, async ({ page }) => {
    await page.goto("https://example.com/login");

    await page.locator("#email").fill(email);
    await page.locator("#password").fill(password);
    await page.locator("#login").click();

    if (validity) {
      await expect(page).toHaveURL(/dashboard/);
    } else {
      await expect(page.locator("#error")).toBeVisible();
    }
  });
}
