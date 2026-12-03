/*
 * API Mocking  & Network interception Demo

https://demo.playwright.dev/api-mocking/
https://demo.playwright.dev/api-mocking/api/v1/fruits

page.route() browser se jaane wali network requests (API requests) ko intercept/capture karta hai.
page.route() is used to intercept and control network requests in Playwright, allowing us to mock, modify, or abort requests
route.fulfill() fake/mock response create karke browser ko return karta hai, bina actual server se response liye.
route.fulfill() is used to provide a custom or mocked response for an intercepted network request
 */

import { ro_MD } from "@faker-js/faker";
import { test, expect } from "@playwright/test";
import { resolveObjectURL } from "buffer";
import { request } from "http";

//Example 1: Mocking API response
test("mocking api request ", async ({ page }) => {
  // Step 1: Intercept the API URL pattern before navigating

  //https://demo.playwright.dev/api-mocking/api/v1/fruits

  await page.route(`**/*/api/v1/fruits`, async (route) => {
    const fakerResponse = [
      { name: "Sham", id: 5 },
      { name: "Ram", id: 6 },
    ];
    // Step 2: Fulfill the request with your mock data
    await route.fulfill({
      status: 200,
      contentType: "application./json",
      json: fakerResponse, // or body : JSON.stringify(fakerResponseBody) // converts Javascript object into JSON string or binary form ||   json: fakerResponse this is direct way
    });
  });

  // Step 3: Go to the page and verify the UI displays the mocked data

  await page.goto("https://demo.playwright.dev/api-mocking/");
  await expect(page.getByText("Sham")).toBeVisible();
  await expect(page.getByText("Ram")).toBeVisible();
});

//Example 2: Mocking API response using API request
//❌ We cannot mock directly API request  - Not supported in Playwright using 'request' fixture | we have to use page fixture with 'page.route('url'.async(route)=>{})'

test("Mock API response", async ({ request }) => {
  const response = await request.get(`https://demo.playwright.dev/api-mocking/api/v1/fruits`);

  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
  expect(response.ok()).toBeTruthy();

  const responseBody = await response.json();
  console.log("Fruits : ", responseBody);
});

//Example 3: Modify a live API response

test("Modify a live API response ", async ({ page }) => {
  // Step 1: Intercept the API URL pattern before navigating

  //https://demo.playwright.dev/api-mocking/api/v1/fruits

  await page.route(`**/*/api/v1/fruits`, async (route) => {
    // 1. Fetch the actual response from the server
    const response = await route.fetch(); //jsonobject ke form me

    // 2. Convert the response to JSON
    const jsonBody = await response.json(); //jsonobject ke form me
    console.log(jsonBody);

    // 3. Modify the response
    jsonBody.push({ name: "RAM", id: 100 });

    await route.fulfill({
      response,
      json: jsonBody,
    });
    console.log("Modified response : ", jsonBody);
  });

  // Step 3: Go to the page and verify the UI displays the mocked data

  await page.goto("https://demo.playwright.dev/api-mocking/");
  await expect(page.getByText("RAM")).toBeVisible();
});

//Example 4: Network Interception - Block specific image extensions

test("Block common image extensions", async ({ page }) => {
  // Intercept requests for common image extensions and block them

  const response = await page.route(`**/*.{png,jpg,jpeg,svg,gif,webq}`, async (route) => {
    console.log("Blocked Url : ", route.request().url());

    await route.abort(); // Abort the request to block the image
  });
  await page.goto("https://demoblaze.com/");
  await page.waitForLoadState("networkidle"); // Sabhi network requests ke complete hone aur network ke shaant (idle) hone tak wait karo

  await expect(page.locator("#login2")).toBeVisible();
});

//Example 5:Amzon example:
test("Block image extensions -Amazon page", async ({ page }) => {
  // Intercept requests for common image extensions and block them
  test.slow();
  const response = await page.route(`**/*.{png,jpg,jpeg,svg,gif,webq}`, async (route) => {
    console.log("Blocked Url : ", route.request().url());
    await route.abort(); // Abort the request to block the image
  });
  await page.goto("https://www.amazon.in/");

  await page.waitForLoadState("networkidle"); // Sabhi network requests ke complete hone aur network ke shaant (idle) hone tak wait karo
});

//Example 6: Another way to Block images( best Approach)

test("Block all images", async ({ page }) => {
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() === "image") {
      console.log("Blocked Url : ", route.request().url());
      await route.abort();

      return;
    }

    await route.continue();
  });
  await page.goto("https://www.amazon.in/");

  await page.waitForLoadState("networkidle"); // Wait for the page to finish loading
});
