import { test, expect } from "@playwright/test";
import dovenv from "dotenv";
dovenv.config();

const GithubConfig = {
  clinet_id: process.env.GITHUB_CLIENT_ID!,
  client_secret: process.env.GITHUB_CLIENT_SECRET!,
  authorization_code: process.env.GITHUB_AUTHORIZATION!,
  token_url: process.env.GITHUB_TOKEN_URL!,
  base_url: process.env.GITHUB_BASE_URL!,
};

let accessToken = "";
test.describe.configure({ mode: "serial" });

test.describe("Git Hub Auth 2 demo test ", () => {
  // ------------------------------------------------------------
  // Generate Access Token
  // ------------------------------------------------------------

  test("Generate auth 2 access token", async ({ request }) => {
    const response = await request.post(GithubConfig.token_url, {
      headers: { Accept: "application/json" },
      form: {
        client_id: GithubConfig.clinet_id,
        client_secret: GithubConfig.client_secret,
        code: GithubConfig.authorization_code,
      },
    });

    const responseBody = await response.json();
    expect(response.status()).toBe(200);

    accessToken = responseBody.access_token;

    expect(accessToken).toBeTruthy();
    console.log(accessToken);

    console.log("Access Token generated Successfully ");
  });

  test(" Bearer token Auth", async ({ request }) => {
    const response = await request.get(`${GithubConfig.base_url}/user/repos`, { headers: { Authorization: `Bearer ${accessToken}` } });
    console.log("Response  : ", response);
    console.log("Response Body : ", await response.json());

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
    expect(response.statusText()).toBe("OK");
  });
});
