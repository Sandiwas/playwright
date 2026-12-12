// 1. What is loginData.filter()?
// loginData → Ek array hai jisme login test data stored hai.
// filter() → JavaScript ka array method hai jo condition ke according data select karta hai.

import { test, expect } from "@playwright/test";
test.describe.configure({mode : 'parallel'})
const loginData = [
  { email: "user1@gmail.com", validity: "valid" },
  { email: "user2@gmail.com", validity: "invalid" },
  { email: "user3@gmail.com", validity: "invalid" },
];

const invalidData = loginData.filter((data) => {
  return data.validity === "invalid";
});

for (const { email, validity } of invalidData) {
  test(`test for ${email}`, async ({ page }) => {
    console.log(email, validity);
  });
}
