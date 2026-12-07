import { Page, Locator, expect } from "@playwright/test";

export class SignUpPage {
  // Define properties
  private readonly page: Page;
  private readonly signUpLink: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly signUpBtn: Locator;

  // Initialize page context and elements
  constructor(page: Page) {
    this.page = page;
    this.signUpLink = this.page.getByRole("link", { name: "Sign up" });
    this.usernameInput = this.page.getByRole("textbox", { name: "Username" });
    this.passwordInput = this.page.getByRole("textbox", { name: "Password" });
    this.signUpBtn = this.page.getByRole("button", { name: "Sign up" });
  }

  // Create reusable user actions
  async navigateToSignUpPage() {
    await this.signUpLink.click();
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
  }
  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }
  async clickOnSignUpBtn() {
    await this.signUpBtn.click();
  }

  async signUp(username: string, password: string): Promise<string> {
    await this.navigateToSignUpPage();
    await this.fillUsername(username);
    await this.fillPassword(password);

    const dialogPromise = this.page.waitForEvent("dialog");
    await this.clickOnSignUpBtn();

    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();

    return message;
  }

  //   this.page.on("dialog", async (dialog) => {
  //   const message = dialog.message();
  //   console.log("dialog message : ", dialog.message());
  //   await dialog.accept();
  // });
  //ye use nahi kiya kyu ki yaha ham message retun nahi kar sakte so we have use other way to handle dialog
}

//sure123/sure123
