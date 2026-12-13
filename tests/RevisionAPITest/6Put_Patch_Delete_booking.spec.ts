// Create booking-->booking id   (post)
// booking id---->Get the booking (Optional) (get)

//token

// booking id + request payload(json)+token ----> partial update the booking (patch)
// booking id + request payload(json)+token ----> full update the booking (put)
// booking id +token ----> delete the booking  (delete)

import { test, expect } from "@playwright/test";
import fs, { readFileSync } from "fs";

test.use({ ignoreHTTPSErrors: true });

// Utility function to read JSON data from file
function readjson(filePath: string): any {
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

const BASE_URL = "https://restful-booker.herokuapp.com";

test("Update Booking - Create, Get, partial update, Update and delete a Booking Record", async ({ request }) => {
  // Step 1: Create a new booking using POST request

  const createBookingData = readjson("./tests/RevisionAPIData/post_request_body.json");
  const createResponse = await request.post(`${BASE_URL}/booking`, { headers: { "Content-Type": "application/json" }, data: createBookingData });

  //validate status code/response
  expect(createResponse.status()).toBe(200);
  expect(createResponse.statusText()).toBe("OK");
  const createdBooking = await createResponse.json();

  const bookingId = createdBooking.bookingid;
  console.log("New booking id : ", bookingId);

  // Step 2 (optional): Get the created booking using GET request
  const getResponse = await request.get(`${BASE_URL}/booking/${bookingId}`);
  //validate status code/response
  expect(getResponse.status()).toBe(200);
  expect(getResponse.statusText()).toBe("OK");

  const bookingDetails = await getResponse.json();
  console.log("Booking details before update:", bookingDetails);

  //Create token  - this is request for Put/patch/delete request
  const tokenData = readjson("./tests/RevisionAPIData/token_request_body.json");
  const tokenResponse = await request.post(`${BASE_URL}/auth`, { headers: { "Content-Type": "application/json" }, data: tokenData });

  //validate status code/response
  expect(tokenResponse.status()).toBe(200);
  expect(tokenResponse.statusText()).toBe("OK");

  const tokenJson = await tokenResponse.json();
  const token = tokenJson.token;
  console.log("Token : ", token);
  console.log("Token generated:", token);

  // Step 3: Partial Update the booking using PATCH request with token in headers
  const partial_updateData = readjson("./tests/RevisionAPIData/patch_request_body.json");

  const partial_UpdateResponse = await request.patch(`${BASE_URL}/booking/${bookingId}`, {
    headers: { "Content-Type": "application/json", Cookie: `token=${token}` },
    data: partial_updateData,
  });

  //validate status code/response
  expect(partial_UpdateResponse.status()).toBe(200);
  expect(partial_UpdateResponse.statusText()).toBe("OK");

  const patial_updatedBooking = await partial_UpdateResponse.json();
  console.log("️ Partial update Booking successfully:", patial_updatedBooking);

  // Step 4: Full Update the booking using PUT request with token in headers
  const updateData = readjson("./tests/RevisionAPIData/put_request_body.json");

  const updateResponse = await request.put(`${BASE_URL}/booking/${bookingId}`, {
    headers: {
      "Content-Type": "application/json",
      Cookie: `token=${token}`,
    },
    data: updateData,
  });

  //validate status code/response;
  expect(updateResponse.status()).toBe(200);
  expect(updateResponse.statusText()).toBe("OK");

  const updatedBooking = await updateResponse.json();
  console.log("️ Full update Booking successfully:", updatedBooking);

  //Step 5: delete booking
  const deleteResponse = await request.delete(`${BASE_URL}/booking/${bookingId}`, {
    headers: { "Content-Type": "application/json", cookie: `token=${token}` },
  });
  expect(deleteResponse.status()).toBe(201);
  expect(deleteResponse.statusText()).toBe("Created");

  console.log("Booking detailes are Deleted...");
});
