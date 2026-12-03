/*
Prerequisites:
Install the required packages:
      npm install ajv

AJV is used for JSON Schema validation.
AJV stands for "Another JSON Schema Validator".

ajv.compile(schema) returns a validator function.
validate(data) checks if the response matches the schema.
*/

import { test, expect } from "@playwright/test";
import Ajv from "ajv";

test.use({ ignoreHTTPSErrors: true });
test("Schema validation", async ({ request }) => {
  //step 1: send request and get the response

  const response = await request.get("https://mocktarget.apigee.net/json");
  const responseBody = await response.json();
  console.log(responseBody);

  //step 2: define the schema
  const schema = {
    type: "object",
    properties: {
      firstName: {
        type: "string",
      },
      lastName: {
        type: "string",
      },
      city: {
        type: "string",
      },
      state: {
        type: "string",
      },
    },
    required: ["firstName", "lastName", "city", "state"],
  };

  //step 3: check response against schema
  const ajv = new Ajv.default();
  const validate = ajv.compile(schema);
  const isvalid = validate(responseBody);
  expect(isvalid).toBeTruthy();
});

test("Schema validation 2 ", async ({ request }) => {
  //step 1: send request and get the response
  const id = 1;
  const response = await request.get(`https://jsonplaceholder.typicode.com/posts/${1}`);
  const responseBody = await response.json();
  console.log(responseBody);

  //step 2: define the schema
  const schema = {
    type: "object",
    properties: {
      userId: {
        type: "integer",
      },
      id: {
        type: "integer",
      },
      title: {
        type: "string",
      },
      body: {
        type: "string",
      },
    },
    required: ["userId", "id", "title", "body"],
  };

  //step 3: check response against schema
  const ajv = new Ajv.default();
  const validate = ajv.compile(schema);
  const isvalid = validate(responseBody);
  expect(isvalid).toBeTruthy();
});
