/* 19. Assertions (Playwright's Expected Conditions)
await expect(locator).toContainText("Admin");
await expect(locator).toHaveText("Admin"); */

// # Playwright Assertions for `page` Fixture

// | Assertion Method             | Return Type     | What it Checks (Easy Meaning) | Auto Retry | Default Timeout | Example                                                  |
// | ---------------------------- | --------------- | ----------------------------- | ---------- | --------------- | -------------------------------------------------------- |
// | `expect(page).toHaveURL()`   | `Promise<void>` | Verifies current page URL     | ✅ Yes      | 5 sec           | `await expect(page).toHaveURL("https://demo.com/home");` |
// | `expect(page).toHaveTitle()` | `Promise<void>` | Verifies page title           | ✅ Yes      | 5 sec           | `await expect(page).toHaveTitle("Dashboard");`           |
