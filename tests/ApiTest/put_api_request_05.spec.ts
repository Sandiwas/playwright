// Create booking-->booking id   (post)
// booking id---->Get the booking (Optional) (get)
//token
// booking id + request payload(json)+token ----> partial update the booking (patch)
// booking id + request payload(json)+token ----> full update the booking (put)
// booking id +token ----> delete the booking  (delete)

import { expect, test } from "@playwright/test";
import fs from "fs";

// Utility function to read JSON data from file
function readjson(filePath: string): any {
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

test("update booking {put}", async ({ request }) => {
  // Step 1: Create a new booking using POST request

  const postRequestBody: any = readjson("testData/post_request_body.json");

  const postResponse = await request.post("/booking", {
    data: postRequestBody,
  });
  const postResponseBody = await postResponse.json();
  console.log(postResponse);
  console.log(postResponseBody);

  //validate status code/response
  expect(postResponse.ok()).toBeTruthy();
  expect(postResponse.status()).toBe(200);

  const bookingid = await postResponseBody.bookingid; // extracting bookingID from json response body
  console.log("Booking id is :", bookingid);

  // Step 2 (optional): Get the created booking using GET request
  const getResponse = await request.get(`/booking/${bookingid}`);
  const getResponseBody = await getResponse.json();
  console.log(getResponseBody);

  //validate status code/response
  expect(getResponse.status()).toBe(200);
  expect(getResponse.statusText()).toBe("OK");

  //Create token  - this is request for Put/patch/delete request
  const tokenRequestBody = readjson("testData/token_request_body.json");
  const tokenResponse = await request.post("/auth", { data: tokenRequestBody });
  const tokenResponseBody = await tokenResponse.json();

  //validate status code/response
  expect(tokenResponse.status()).toBe(200);
  expect(tokenResponse.statusText()).toBe("OK");

  const token = await tokenResponseBody.token;
  console.log("token generated : ", token);

  // Step 3: Partial Update the booking using PATCH request with token in headers
  const putRequestBody = readjson("testData/put_request_body.json");

  const putResponse = await request.put(`/booking/${bookingid}`,
    {
      headers: {
        "Content-Type": "application/json",
        "Cookie": `token=${token}`
      },
      data: putRequestBody
    });

  const putResponseBody = await putResponse.json();

  expect(putResponse.status()).toBe(200);
  expect(putResponse.ok()).toBeTruthy();

  console.log(putRequestBody);
});
