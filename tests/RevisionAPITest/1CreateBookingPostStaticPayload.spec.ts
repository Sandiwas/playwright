/*
Test: Create Booking
Request Type:  Post 
Request Body: Static
*/

import { test, expect, request } from "@playwright/test";
//test.use({ ignoreHTTPSErrors: true });
const Base_Url: string = "https://restful-booker.herokuapp.com";

test("Create booking with static data", async () => {
  const apiContext = await request.newContext({ ignoreHTTPSErrors: true });
  const requestPayload: any = {
    firstname: "Jim",
    lastname: "Brown",
    totalprice: 1000,
    depositpaid: true,
    bookingdates: {
      checkin: "2026-08-01",
      checkout: "2026-08-05",
    },
    additionalneeds: "Breakfast",
  };
  const response = await apiContext.post(`${Base_Url}/booking`, { headers: { "Content-Type": "application/json" }, data: requestPayload });

  //Print the response
  console.log(response);
  console.log(await response.json());

  //status code validation
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(response.statusText()).toBe("OK");

  //Headre Validation
  const header = response.headers();

  expect(header["content-type"]).toContain("application/json");
  console.log(header["content-type"]);

  expect(header["server"]).toBe("Heroku");
  console.log(header["server"]);

  //validate timeing
  const time = response.timing();
  const responseTime = time.responseEnd;
  console.log(responseTime);
  expect(responseTime).toBeLessThan(5000);

  //this is optional of   ==>  //validate booking object fileld
  const responseBody = await response.json();

  //validate Response body
  //const booking = responsePayload.booking;
  //expect(booking).toMatchObject(requestPayload);
  //or
  //validate booking object fileld
  expect(responseBody).toHaveProperty("bookingid");
  expect(responseBody).toHaveProperty("booking");
  expect(responseBody).toHaveProperty("booking.firstname");
  expect(responseBody).toHaveProperty("booking.lastname");
  expect(responseBody).toHaveProperty("booking.totalprice");
  expect(responseBody).toHaveProperty("booking.depositpaid");
  expect(responseBody).toHaveProperty("booking.bookingdates.checkin");
  expect(responseBody).toHaveProperty("booking.bookingdates.checkout");
  expect(responseBody).toHaveProperty("booking.additionalneeds");

  //asymetric assertion (asertion under assertion)
  expect(responseBody.bookingid).toEqual(expect.any(Number));
  expect(responseBody.bookingid).toBeGreaterThan(0);
  expect(responseBody.booking).toEqual(expect.any(Object));

  //validate booking object fileld or
  const booking = responseBody.booking;
  expect(booking).toMatchObject(requestPayload);

  const booking1 = responseBody.booking;
  expect(booking1).toMatchObject({
    firstname: "Jim",
    lastname: "Brown",
    totalprice: 1000,
    depositpaid: true,
    bookingdates: {
      checkin: "2026-08-01",
      checkout: "2026-08-05",
    },
    additionalneeds: "Breakfast",
  });

  //validate bookingDates object

  const bookingdates = booking.bookingdates;
  expect(bookingdates).toMatchObject({
    checkin: "2026-08-01",
    checkout: "2026-08-05",
  });

  console.log("Validation complete");
  await apiContext.dispose();

  //await apiContext.dispose(); ka matlab hai API context ko close kar do aur uske resources free kar do.
});

/*
Create Booking API - Lessons Learned / Common Mistakes
response.ok() Validation
❌ Avoid:

expect(responseBody.ok());

✅ Use:

expect(responseBody.ok()).toBeTruthy();

or

expect(responseBody.ok()).toBe(true);

Reason: expect() ke saath proper matcher use karo.

Content-Type Validation
❌ Avoid exact match:

expect(header["content-type"]) .toBe("application/json; charset=utf-8");

✅ Prefer:

expect(header["content-type"]) .toContain("application/json");

Reason: Charset future me change ho sakta hai, test unnecessary fail ho sakta hai.

bookingid Type Validation
✅ Add:

expect(responsePayload.bookingid) .toEqual(expect.any(Number));

expect(responsePayload.bookingid) .toBeGreaterThan(0);

Reason: Sirf Number nahi, valid positive id bhi verify ho jaye.

Response Body Validation
❌ Unnecessary:

expect(responsePayload).toHaveProperty("booking.firstname"); expect(responsePayload).toHaveProperty("booking.lastname"); // many more...

✅ Better:

expect(responsePayload.booking) .toMatchObject(requestPayload);

Reason: Complete object ek hi assertion me validate ho jata hai.

response.json() Returns Promise
❌ Common mistake:

const responsePayload = responseBody.json();

✅ Correct:

const responsePayload = await responseBody.json();

Reason: json() Promise return karta hai.

Response Time Validation
❌ Wrong:

expect(responseBody.timing()).toBeLessThan(5000);

✅ Correct:

const responseTime = responseBody.timing().responseEnd;

expect(responseTime).toBeLessThan(5000);

Reason: timing() object return karta hai, number nahi.

Validate Response, Not Request
❌ Wrong:

expect(requestPayload.bookingid) .toEqual(expect.any(Number));

✅ Correct:

expect(responsePayload.bookingid) .toEqual(expect.any(Number));

Reason: bookingid response me aata hai, request payload me nahi.

Cleanup API Context
✅ Add at end:

await apiContext.dispose();

Reason: API context close karke resources release karta hai.

FINAL REMINDER

✅ await response.json()

✅ expect(response.ok()).toBeTruthy()

✅ expect(header["content-type"]).toContain("application/json")

✅ expect(responsePayload.booking).toMatchObject(requestPayload)

✅ expect(responsePayload.bookingid).toBeGreaterThan(0)

✅ await apiContext.dispose()

✅ Avoid validating response fields from requestPayload.

✅ Use toMatchObject() wherever possible instead of too many toHaveProperty() assertions.
*/
