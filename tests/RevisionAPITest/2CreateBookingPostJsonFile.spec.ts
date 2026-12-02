import { test, expect } from "@playwright/test";
import fs from "fs";

test.use({ ignoreHTTPSErrors: true });

const Base_Url = "https://restful-booker.herokuapp.com";

test("Create booking with JSON data", async ({ request }) => {
  //Reading data from json (json string data convert in JavaScript Objec)
  const filePath: any = "./tests/RevisionAPIData/post_request_body.json";
  const requestBody = JSON.parse(fs.readFileSync(filePath, "utf-8")); //JSON text ko JavaScript object mein convert karta hai.(.json file ka data json string fromat me rahta he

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

//Interview answer: fs.readFileSync() reads JSON file content as a string, and JSON.parse() converts that string into a JavaScript object.
