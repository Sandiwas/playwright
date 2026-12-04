import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
  private readonly page: Page;
  private readonly loginLink: Locator;
  private readonly txtUsername: Locator;
  private readonly txtPassword: Locator;
  private readonly btnLogin: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = this.page.getByRole("link", { name: "Log in" });
    this.txtUsername = this.page.locator("#loginusername");
    this.txtPassword = this.page.locator("#loginpassword");
    this.btnLogin = this.page.getByRole("button", { name: "Log in" });
  }

  // Verification methods

  async verifyLoginLinkIsVisible() {
    await expect(this.loginLink).toBeVisible();
  }
  async verifyLoginButtonEnable() {
    await expect(this.btnLogin).toBeEnabled();
  }

  async navigateToLoginPage(): Promise<void> {
    await this.loginLink.click();
  }
  async fillUsername(username: string): Promise<void> {
    await this.txtUsername.clear();
    await this.txtUsername.fill(username);
  }
  async fillPassword(password: string): Promise<void> {
    await this.txtPassword.clear();
    await this.txtPassword.fill(password);
  }

  async clickOnLogin(): Promise<void> {
    await this.btnLogin.click();
  }

  // Composite methods
  async login(username: string, password: string) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickOnLogin();
  }

  // Helper methods
  async getUsernameValue(): Promise<string> {
    return await this.txtUsername.inputValue();
  }
  async getPasswordValue(): Promise<string> {
    return await this.txtPassword.inputValue();
  }
}
