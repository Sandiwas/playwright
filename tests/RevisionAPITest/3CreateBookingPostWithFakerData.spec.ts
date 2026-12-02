import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { DateTime } from "luxon";

test.use({ ignoreHTTPSErrors: true });

const Base_Url = "https://restful-booker.herokuapp.com";

test("Create booking with Faker data", async ({ request }) => {
  const firstname = faker.person.firstName();
  const lastname = faker.person.lastName();
  const totalprice = faker.number.int({ min: 100, max: 500 });
  const depositpaid = faker.datatype.boolean();
  const checkinDate = DateTime.now().toFormat("yyyy-MM-dd");
  const checkoutDate = DateTime.now().plus({ day: 5 }).toFormat("yyyy-MM-dd");
  const additionalneeds = "super bowls";

  const requestBody = {
    firstname: firstname,
    lastname: lastname,
    totalprice: totalprice,
    depositpaid: depositpaid,
    bookingdates: {
      checkin: checkinDate,
      checkout: checkoutDate,
    },
    additionalneeds: additionalneeds,
  };
  //send the post request
  const response = await request.post(`${Base_Url}/booking`, { headers: { "Content-Type": "application/json" }, data: requestBody });
  const responseBody = await response.json();

  //Print the response
  console.log("Response Body : ", responseBody);

  //validate status code/response
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(response.statusText()).toBe("OK");

  //Validating response body
  expect(responseBody).toHaveProperty("bookingid");
  expect(responseBody).toHaveProperty("booking");
  expect(responseBody).toHaveProperty("booking.firstname");
  expect(responseBody.bookingid).toEqual(expect.any(Number));

  // Validate booking fields
  const booking = responseBody.booking;
  expect(responseBody.booking).toMatchObject({
    firstname: requestBody.firstname,
    lastname: requestBody.lastname,
    totalprice: requestBody.totalprice,
    depositpaid: requestBody.depositpaid,
    bookingdates: { checkin: requestBody.bookingdates.checkin, checkout: requestBody.bookingdates.checkout },
    additionalneeds: requestBody.additionalneeds,
  });

  expect(booking.bookingdates).toMatchObject({ checkin: requestBody.bookingdates.checkin, checkout: requestBody.bookingdates.checkout });

  console.log("Validation complete");
  await request.dispose();
});
