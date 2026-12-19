/*
https://jsonplaceholder.typicode.com/guide/

 */
import { test, expect } from "@playwright/test";
import { request } from "http";
test.describe.configure({ mode: "serial" });
test.use({ ignoreHTTPSErrors: true });

// 1: GET Request
test("basic GET request", async ({ request }) => {
  const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  console.log(responseBody);
  expect(responseBody.id).toBe(1);

    expect(responseBody.userId).toBe(1);
    expect(responseBody.title).toBeTruthy();
    expect(responseBody.body).toBeTruthy();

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

// 2: GET with Query Parameters
//https://jsonplaceholder.typicode.com/posts?userId=1
test("GET with query parameters", async ({ request }) => {
  const response = await request.get("https://jsonplaceholder.typicode.com/posts/", { params: { userId: 1 } });

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  console.log(responseBody);


});

// 3: POST Request

test("POST request", async ({ request }) => {
  const requestBody: any = {
    title: "foo",
    body: "bar",
    userId: 1,
  };
  const response = await request.post("https://jsonplaceholder.typicode.com/posts", {
    data: requestBody,
    headers: { "Content-Type": "application/json; charset=UTF-8" },
  });

  const responseBody = await response.json();
  console.log(response);
  console.log(responseBody);

  expect(response.status()).toBe(201);
  expect(response.statusText()).toBe("Created");
  expect(responseBody).toHaveProperty("id");
  console.log("Id genereted ", responseBody.id);
  expect(responseBody.id).toBe(101);

  expect(responseBody).toMatchObject(requestBody)
});

// 4: PUT Request

test("Put request", async ({ request }) => {
  const requestBody = {
    id: 1,
    title: "Updated Title",
    body: "Updated Body",
    userId: 1,
  };
  const response = await request.put("https://jsonplaceholder.typicode.com/posts/1", {
    headers: { "Content-Type": "application/json" },
    data: requestBody,
  });
  console.log(response);

  const responseBody = await response.json();
  console.log(responseBody);
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
  expect(responseBody.title).toBe("Updated Title");
  expect(responseBody.body).toBe("Updated Body");
});

//5: PATCH Request

test("PATCH request", async ({ request }) => {
  const requestBody = {
    title: "Patched Title",
  };

  const response = await request.patch("https://jsonplaceholder.typicode.com/posts/1", {
    headers: { "Content-Type": "application/json" },
    data: requestBody,
  });
  const responseBody = await response.json();
  console.log(responseBody);
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
  expect(responseBody.title).toBe("Patched Title");
});

// 6: DELETE Request

test("DELETE request", async ({ request }) => {
  const response = await request.delete("https://jsonplaceholder.typicode.com/posts/1");
  const responseBody = await response.json();
  console.log(response);
  console.log(responseBody);
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
});

//  7: Request with Headers

test("Request with header", async ({ request }) => {
  const response = await request.get("https://jsonplaceholder.typicode.com/posts/1", {
    headers: { "Content-Type": "application/json; charset=UTF-8", "X-Custom-Header": "custom-value" },
  });

  const responseBody = await response.json();
  console.log(responseBody);
  expect(response.ok()).toBeTruthy();
});

// 8: Request with Timeout
test("request with timeout", async ({ request }) => {
  const response = await request.get("https://jsonplaceholder.typicode.com/posts/1", { timeout: 30000 });
  const responseBody = await response.json();
  console.log(responseBody);
  expect(response.ok()).toBeTruthy();
});

// 9: Response Headers

test("response headers", async ({ request }) => {
  const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
  const headres = response.headers();
  console.log(headres);
  expect(headres["content-type"]).toContain("application/json");
});

// 10: Response Body Types

test("response body types", async ({ request }) => {
  const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");

  const jsonResponseBody = await response.json();
  expect(jsonResponseBody.id).toBe(1);
  console.log(jsonResponseBody);

  // Text
  const response2 = await request.get("https://jsonplaceholder.typicode.com/posts/1");
  const response2Text = await response2.text();
  console.log(response2Text);

  expect(response2Text).toContain("id");
});
