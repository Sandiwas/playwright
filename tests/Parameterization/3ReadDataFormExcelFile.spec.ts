import { test, expect } from "@playwright/test";
import XLSX from "xlsx";

const filePath = "testData/data.xlsx";
const workbook = XLSX.readFile(filePath);
const firstsheet = workbook.SheetNames[0];
const worksheet = workbook.Sheets[firstsheet];

const loginData: any = XLSX.utils.sheet_to_json(worksheet);

test.describe("Login data driven test", () => {
  for (const { email, password, validity } of loginData) {
    test(`login test for ${email}`, async ({ page }) => {
      console.log(`${email} , ${password} ,${validity}`);
    });
  }
});
