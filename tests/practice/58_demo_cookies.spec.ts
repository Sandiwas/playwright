import { test, expect, chromium } from "@playwright/test";

test("cookies Demo", async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await context.addCookies([
    {
      name: "username",
      value: "Pavan",
      domain: "playwright.dev",
      path: "/",
      httpOnly: false,
      secure: true,
      sameSite: "Lax",
    },
    {
      name: "auth_token",
      value: "xyz123secret",
      url: "https://example.com",
    },
  ]);

  //Get all the cookies
  let Allcookies = await context.cookies();
  console.log("Cookies : ", Allcookies);

  // 2) Retrieve the cookie by name
  const retrivecookies = Allcookies.find((cookie) => cookie.name === "auth_token");
  console.log("Rerive cookies by name : ", retrivecookies);

  // 3) Retrieve all cookies
  const cookiesCount = Allcookies.length;
  console.log("lenght of ", cookiesCount);
  expect(cookiesCount).toBeGreaterThan(0);

  //Retrieve cookies only for this URL
  const cookies = await context.cookies(["https://example.com"]);
  console.log("Cookies for URL:");
  console.log(cookies);

  console.log("Printing all the cookies...value like name value and url maens domain");
  for (let cookie of Allcookies) {
    console.log(`${cookie.name}  ${cookie.value} ${cookie.domain}`);
  }

  //Clear the cookies
  await context.clearCookies();
  Allcookies = await context.cookies();
  console.log("After clearrning cookies : ", Allcookies);

  // Verify the number of cookies after deletion
  expect(Allcookies.length).toBe(0);
  expect(Allcookies).toHaveLength(0);
  expect(Allcookies).toEqual([]);

  // Close Context
  await context.close();
  // Close Browser
  await browser.close();
});

/*
In real-world applications, cookies are commonly used for:

Remembering login sessions
Saving user preferences (language, theme, currency)
Authentication (JWT -JSON Web Token/Session ID)
Tracking user activities
Personalizing the application

Browser --> context ---> page


1. Create Browser Context	    browser.newContext()
2. Create New Page	            context.newPage()
3. Add Cookies	                context.addCookies()
4. Get Cookies	                context.cookies()
5. Clear Cookies	            context.clearCookies()
*/
