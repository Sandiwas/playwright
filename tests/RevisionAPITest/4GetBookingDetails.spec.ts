import { test, expect, APIRequest, APIRequestContext } from "@playwright/test";

test.use({ ignoreHTTPSErrors: true });

const BASE_URL = "https://restful-booker.herokuapp.com";

test("GET Booking Details by ID - Path param", async ({ request }) => {
  const bookingId = 1;
  const response = await request.get(`${BASE_URL}/booking/${bookingId}`);
  const responseBody = await response.json();

  console.log("Response Body : ", responseBody);

  //validate status code/response
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");

  // Optionally validate expected fields if known
  expect(responseBody).toHaveProperty("firstname");
  expect(responseBody).toHaveProperty("lastname");
  expect(responseBody.bookingdates).toHaveProperty("checkin");
});

test("GET Booking Details by Name - Query params", async ({ request }) => {
  const firstname = "Jim";
  const lastname = "Brown";
  const response = await request.get(`${BASE_URL}/booking/`, { params: { firstname, lastname } });

  const responseBody = await response.json();
  console.log("response Body : ", responseBody);

  //validate status code/response
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");

  for (const item of responseBody) {
    console.log("item name : ", item);
    console.log("item length :", item.bookingid);
    console.log("Type of iteam :", typeof item.bookingid);

    expect(item).toHaveProperty("bookingid");
    expect(item.bookingid).toBeGreaterThan(0);
    expect(typeof item.bookingid).toBe("number");
  }
});

// [
//   { bookingid: 29 },
//   { bookingid: 82 },
//   { bookingid: 130 },
//   { bookingid: 139 },
//   { bookingid: 200 },
//   { bookingid: 214 },
//   { bookingid: 251 },
//   { bookingid: 305 },
//   { bookingid: 402 },
//   { bookingid: 481 },
//   { bookingid: 575 },
// ];

test("GET Booking Details by Name - Query params direct value ", async ({ request }) => {
  const response = await request.get(`${BASE_URL}/booking/`, { params: { firstname: "Jim", lastname: "Brown" } });

  const responseBody = await response.json();
  console.log("response Body : ", responseBody);

  //validate status code/response
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");

  for (const item of responseBody) {
    console.log("item name : ", item);
    console.log("item length :", item.bookingid);
    console.log("Type of iteam :", typeof item.bookingid);

    expect(item).toHaveProperty("bookingid");
    expect(item.bookingid).toBeGreaterThan(0);
    expect(typeof item.bookingid).toBe("number");
  }
});
