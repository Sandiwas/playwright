/*
1) No Auth (Public API)
2) Basic Auth
3) Bearer Token
4) API Key (in header or query)
*/
import { test, expect } from "@playwright/test";
import { request } from "http";
import { describe } from "node:test";

test.describe.configure({ mode: "serial" });

test.use({ ignoreHTTPSErrors: true });

test("No auth ", async ({ request }) => {
  const response = await request.get(`https://jsonplaceholder.typicode.com/posts/1`);
  const responseBody = await response.json();
  console.log(responseBody);

  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
  expect(response.ok()).toBeTruthy();

  expect(responseBody).toHaveProperty("userId");
  expect(responseBody).toHaveProperty("id");
  expect(responseBody).toHaveProperty("title");
  expect(responseBody).toHaveProperty("body");

  expect(responseBody).toEqual(expect.any(Object));
});
