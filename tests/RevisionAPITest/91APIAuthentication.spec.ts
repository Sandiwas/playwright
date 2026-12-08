/*
1) No Auth (Public API)
2) Basic Auth
3) Bearer Token
4) API Key (in header or query)
*/
import { test, expect, request } from "@playwright/test";
import { describe } from "node:test";

test.describe.configure({ mode: "serial" });
test.describe("Auth Test", () => {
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

    expect(responseBody.userId).toEqual(1);
    expect(responseBody.id).toBe(1);

    expect(responseBody).toEqual(expect.any(Object));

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
  });

  test("Basic Auth HttpBin", async ({ request }) => {
    const response = await request.get("https://httpbin.org/basic-auth/user/pass", {
      headers: { Authorization: "Basic " + Buffer.from("user:pass").toString("base64") },
    });

    // console.log("Response Body : ", response);
    const responseBody = await response.json();
    console.log("Response Body : ", responseBody);

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");
    expect(response.ok()).toBeTruthy();

    expect(responseBody).toHaveProperty("authenticated");
    expect(responseBody).toHaveProperty("user");
    expect(responseBody).toHaveProperty("authorized");

    expect(responseBody).toMatchObject({ authenticated: true, user: "user", authorized: true });

    expect(responseBody.authenticated).toBe(true);
    expect(responseBody.user).toBe("user");
    expect(responseBody.authorized).toBe(true);
    expect(responseBody).toEqual(expect.any(Object));
  });

  test("Basic auth 2 ", async () => {
    const apiContext = await request.newContext({ ignoreHTTPSErrors: true, baseURL: "https://httpbin.org" });

    const response = await apiContext.get("/basic-auth/user/pass", {
      headers: { Authorization: "Basic " + Buffer.from("user:pass").toString("base64") },
    });
    const responseBody = await response.json();
    console.log("Response Body : ", responseBody);

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");
    expect(response.ok()).toBeTruthy();

    expect(responseBody).toHaveProperty("authenticated");
    expect(responseBody).toHaveProperty("user");
    expect(responseBody).toHaveProperty("authorized");

    expect(responseBody).toMatchObject({ authenticated: true, user: "user", authorized: true });

    expect(responseBody.authenticated).toBe(true);
    expect(responseBody.user).toBe("user");
    expect(responseBody.authorized).toBe(true);
    expect(responseBody).toEqual(expect.any(Object));
  });

  test("Bearer token Auth", async ({ request }) => {
    const token = "";
    const response = await request.get("https://api.github.com/user/repos", { headers: { Authorization: `Bearer ${token}` } });
    console.log("Response  : ", response);
    console.log("Response Body : ", await response.json());

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
    expect(response.statusText()).toBe("OK");
  });

  test("API key Auth ", async () => {
    const apiContext = await request.newContext({ ignoreHTTPSErrors: true, baseURL: "https://api.openweathermap.org" });
    const response = await apiContext.get("/data/2.5/weather", { params: { q: "Pune", appid: "2e2c7f937c4b6cb993d40266bbd6a323" } });
    const responseBody = await response.json();
    console.log("Response Body : ", responseBody);
    console.log("Response : ", response);

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
    expect(response.statusText()).toBe("OK");
  });

  test("Verify API Key 2nd Authentication", async ({ request }) => {
    const response = await request.get("http://api.weatherapi.com/v1/current.json", {
      params: { q: "Paris", key: "cb4c0b4eb964499a85755711263007" },
    });

    const responseBody = await response.json();
    console.log("Response Body : ", responseBody);
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");
    expect(response.ok()).toBeTruthy();
  });
});

///https://api.openweathermap.org/data/2.5/weather
//http://api.weatherapi.com/v1/current.json
//npx playwright test tests/RevisionAPITest/91APIAuthentication.spec.ts --grep "Auth Test" --reporter=list
