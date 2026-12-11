import { test, expect } from "@playwright/test";
import fs from "fs";

const jsonFilePath = "testData/data.json";
const loginData: any = JSON.parse(fs.readFileSync(jsonFilePath, "utf-8"));

test.describe("Login data driven test", () => {
  for (const { email, password, validity } of loginData) {
    test(`login test for ${email}`, async ({ page }) => {
 console.log(`${email} , ${password} ,${validity}`);
    });
  }
});
