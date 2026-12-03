/*
File Upload & Download using API Chaining
API Reference:
https://fakeapi.platzi.com/en/rest/files/
*/

import { test, expect } from "@playwright/test";
import fs from "fs";

test.describe.serial("file upload and download", () => {
  let uploadedFileName = "";

  test("upload file", async ({ request }) => {
    const response = await request.post(`https://api.escuelajs.co/api/v1/files/upload`, {
      multipart: {
        file: {
          name: "test.txt",
          mimeType: "test/plain",
          buffer: fs.readFileSync("./upload/test.txt"),
        },
      },
    });

    //status validation
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");
    expect(response.ok()).toBeTruthy();

    const responseBody = await response.json();
    expect(responseBody.originalname).toBe("test.txt");
    uploadedFileName = responseBody.filename;
    console.log("Uploaded Text File:", uploadedFileName);
  });

  test("download file", async ({ request }) => {
    const response = await request.get(`https://api.escuelajs.co/api/v1/files/${uploadedFileName}`);

    //status validation
    expect(response.status()).toBe(200);
    const fileContent = await response.text();
    expect(fileContent).toContain("Automation is fun");
  });
});
