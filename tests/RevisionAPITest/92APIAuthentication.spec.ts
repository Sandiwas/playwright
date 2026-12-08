/*
1) No Auth (Public API)
2) Basic Auth
3) API Key (in header or query)
4) Bearer Token
*/

import { test, expect, request } from "@playwright/test";
import dotenv from "dotenv";
import { buffer } from "node:stream/consumers";

dotenv.config();

//How to maintain sensitive dayta in automation

test.use({ ignoreHTTPSErrors: true });

test(" 1 No auth", async ({ request }) => {
  const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
  const responseBody = await response.json();
  console.log("Response Body ", responseBody);

  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
  expect(response.ok()).toBeTruthy();

  expect(responseBody).toMatchObject({
    userId: 1,
    id: 1,
    title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    body:
      "quia et suscipit\n" +
      "suscipit recusandae consequuntur expedita et cum\n" +
      "reprehenderit molestiae ut ut quas totam\n" +
      "nostrum rerum est autem sunt rem eveniet architecto",
  });

  expect(responseBody).toHaveProperty("id");
  expect(responseBody).toHaveProperty("userId");
  expect(responseBody).toHaveProperty("title");
  expect(responseBody).toHaveProperty("body");
  expect(responseBody).toEqual(expect.any(Object));
});

test(" 2 Basic auth using .env file", async ({ request }) => {
  const username = process.env.BASIC__AUTH_USERNAME;
  const passowrd = process.env.BASIC__AUTH_PASSWORD;
  const base64Credential = Buffer.from(`${username}:${passowrd}`).toString("base64");
  const response = await request.get("https://postman-echo.com/basic-auth/", {
    headers: { Authorization: `Basic ${base64Credential}` },
  });

  const responseBody = await response.json();
  console.log("Response Body : ", responseBody);
  expect(responseBody).toHaveProperty("authenticated");
  expect(responseBody).toMatchObject({ authenticated: true });
  expect(responseBody.authenticated).toBe(true);

  console.log("Base");
});

test(" 3 Basic auth using .env file", async ({ request }) => {
  const username = process.env.BASIC__AUTH_USERNAME;
  const passowrd = process.env.BASIC__AUTH_PASSWORD;

  const response = await request.get("https://postman-echo.com/basic-auth/", {
    headers: { Authorization: "Basic " + Buffer.from(`${username}:${passowrd}`).toString("base64") },
  });

  const responseBody = await response.json();
  console.log("Response Body : ", responseBody);
  expect(responseBody).toHaveProperty("authenticated");
  expect(responseBody).toMatchObject({ authenticated: true });
  expect(responseBody.authenticated).toBe(true);
});

test("4 API key Auth ", async ({ request }) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  const response = await request.get("https://api.openweathermap.org/data/2.5/weather", { params: { q: "Pune", appid: apiKey! } });
  const responseBody = await response.json();
  console.log(responseBody);

  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
  expect(response.ok()).toBeTruthy();
});

test(" 5 API key Auth ", async () => {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const apiContext = await request.newContext({ ignoreHTTPSErrors: true, baseURL: "https://api.openweathermap.org" });
  const response = await apiContext.get("/data/2.5/weather", { params: { q: "Pune", appid: apiKey! } });
  const responseBody = await response.json();
  console.log("Response Body : ", responseBody);
  console.log("Response : ", response);

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(response.statusText()).toBe("OK");
});

test(" 6 Verify API Key 2nd Authentication", async ({ request }) => {
  const apiKey = process.env.WEATHERAPI_KEY;
  const response = await request.get("http://api.weatherapi.com/v1/current.json", {
    params: { q: "Paris", key: apiKey! },
  });

  const responseBody = await response.json();
  console.log("Response Body : ", responseBody);
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
  expect(response.ok()).toBeTruthy();
});

test(" 7 Bearer token Auth", async ({ request }) => {
  const token = process.env.GITHUB_BEARER_TOKEN;
  const response = await request.get("https://api.github.com/user/repos", { headers: { Authorization: `Bearer ${token}` } });
  console.log("Response  : ", response);
  console.log("Response Body : ", await response.json());

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(response.statusText()).toBe("OK");
});
