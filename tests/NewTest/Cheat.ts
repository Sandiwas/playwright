/* 19. Assertions (Playwright's Expected Conditions)
await expect(locator).toContainText("Admin");
await expect(locator).toHaveText("Admin"); */

// # Playwright Assertions for `page` Fixture

// | Assertion Method             | Return Type     | What it Checks (Easy Meaning) | Auto Retry | Default Timeout | Example                                                  |
// | ---------------------------- | --------------- | ----------------------------- | ---------- | --------------- | -------------------------------------------------------- |
// | `expect(page).toHaveURL()`   | `Promise<void>` | Verifies current page URL     | ✅ Yes      | 5 sec           | `await expect(page).toHaveURL("https://demo.com/home");` |
// | `expect(page).toHaveTitle()` | `Promise<void>` | Verifies page title           | ✅ Yes      | 5 sec           | `await expect(page).toHaveTitle("Dashboard");`           |



Methods Where Selector Directly Pass Hota Hai
TypeScript
page.click(selector)
page.fill(selector, value)
page.check(selector)
page.uncheck(selector)
page.hover(selector)
page.focus(selector)
page.press(selector, key)
page.selectOption(selector, value)
page.dblclick(selector)
page.tap(selector)
page.waitForSelector(selector)
page.isVisible(selector)
page.isEnabled(selector)
page.isChecked(selector)
page.textContent(selector)
page.innerText(selector)
page.inputValue(selector)
Real Example
TypeScript
await page.fill('#username', 'admin');
await page.fill('#password', 'admin123');
await page.click('button[type="submit"]');
await page.waitForSelector('.dashboard')