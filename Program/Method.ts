// TypeScript String methods

// let text: string = "Automation Exercise";

// text.length               // 19
// text.toUpperCase()        // AUTOMATION EXERCISE
// text.toLowerCase()        // automation exercise
// text.trim()               // Remove spaces
// text.includes("Exercise") // true
// text.startsWith("Auto")   // true
// text.endsWith("Exercise") // true
// text.indexOf("Exercise")  // 11
// text.lastIndexOf("e")     // Last occurrence
// text.charAt(0)            // A
// text.slice(0, 10)         // Automation
// text.substring(0, 10)     // Automation
// text.replace("Exercise","Test")
// text.replaceAll("e","E")
// text.split(" ")           // ["Automation","Exercise"]
// text.concat(" Demo")
// text.repeat(2)


//String Assertion Methods (Playwright/Jest)

// expect(text).toContain("Exercise");
// expect(text).toBe("Automation Exercise");
// expect(text).toEqual("Automation Exercise");
// expect(text).toMatch("Exercise");

//Locator Assertion Methods
// await expect(locator).toContainText("Exercise");
// await expect(locator).toHaveText("Automation Exercise");
// await expect(locator).toBeVisible();
// await expect(locator).toBeEnabled();

// String  → includes(), startsWith(), endsWith()
// String Assertion → toContain(), toBe(), toMatch()

// Locator → toContainText(), toHaveText(), toBeVisible()



//-------------------------------------------------------------------------------------------------------------------------------------
/*
await locator.inputValue();   // string
await locator.innerText();    // string
await locator.textContent();  // string | null
await locator.count();        // number

await expect(locator).toBeVisible();
await expect(locator).toHaveText("Welcome");
await expect(locator).toContainText("Welcome");
await expect(locator).toHaveCount(5);
await expect(locator).toBeChecked();
await expect(locator).toHaveValue("Admin");

 */
// const value = await locator.inputValue();
// expect(value).toBe("Admin");
// expect(value).toContain("Adm");
// expect(value).toHaveLength(5);
// expect(value.length).toBe(5);

// const text = await locator.innerText();
// expect(text).toBe("Welcome");
// expect(text).toContain("Wel");
// expect(text).toHaveLength(7);
// expect(text.length).toBeGreaterThan(0);

/* 
await expect(locator).toHaveCount(5);
await expect(locator).toHaveText("Welcome");
await expect(locator).toContainText("Welcome");
await expect(locator).toBeChecked();
await expect(locator).toHaveValue("Admin");

await expect(locator).toBeEnabled();
await expect(locator).toBeVisible();
await expect(locator).toBeHidden();
await expect(locator).toBeEnabled();
await expect(locator).toBeDisabled();
await expect(locator).toBeEditable();
await expect(locator).toBeEmpty();
await expect(locator).not.toBeChecked();
await expect(locator).toHaveAttribute("type", "text");
await expect(locator).toHaveClass("active");
await expect(locator).toHaveCSS("color", "rgb(255, 0, 0)");
await expect(locator).toHaveId("username");
await expect(locator).toBeFocused();
await expect(locator).toHaveJSProperty("disabled", false); */

// await expect(locator).toBeVisible();
// await expect(locator).toBeHidden();
// await expect(locator).toBeEnabled();
// await expect(locator).toBeDisabled();
// await expect(locator).toBeChecked();
// await expect(locator).toHaveText("Admin");
// await expect(locator).toContainText("Admin");
// await expect(locator).toHaveValue("Admin");
// await expect(locator).toHaveAttribute("type", "text");
// await expect(locator).toHaveCount(5);


// const inputText = await searchTextBox.inputValue();

// expect(inputText).toHaveLength(8); // ✅ string
// expect(inputText.length).toBe(8);  // ✅ number


// locator → toHaveText(), toHaveValue(), toHaveCount()
// string variable → toBe(), toContain(), toHaveLength()
// number variable → toBe(), toBeGreaterThan()