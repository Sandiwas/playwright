import { test, expect } from "@playwright/test";
import fs from "fs";
import { parse } from "csv-parse/sync";


const filePath = 'testData/data.csv';
const fileContent = fs.readFileSync(filePath , 'utf-8');
const loginData :any =parse(fileContent , {columns :true , skip_empty_lines : true})

test.describe("Login data driven test", () => {
  for (const { email, password, validity } of loginData) {
    test(`login test for ${email}`, async ({ page }) => {
      console.log(`${email} , ${password} ,${validity}`);
    });
  }
});