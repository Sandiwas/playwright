import { Page, Locator, expect } from "@playwright/test";


export class HomePage {
  readonly page: Page;
  readonly productlink: Locator;
  readonly addToCardButton: Locator;
  readonly cartLink: Locator;
  readonly categoryLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productlink = this.page.locator(".card-title");
    this.addToCardButton = this.page.locator("a:has-text('Add to cart')");
    this.cartLink = this.page.locator("#cartur");
    this.categoryLinks = this.page.locator(".list-group a");
  }
  // Navigation methods

  async navigateToCartPage(): Promise<void> {
    await this.cartLink.click();
  }
  //selelct Product
  async selectProductByName(productName: string): Promise<void> {
    const products = await this.productlink.all();
    for (const product of products) {
      const name = await product.textContent();
      if (name?.trim() === productName) {
        await product.click();
        return;
      }
    }
    throw new Error(` ${productName} is not found on Page `);
  }

  // Category filtering
  async selectCategory(categoryName: string) {
    const categaries = await this.categoryLinks.all();
    for (const categary of categaries) {
      const name = await categary.textContent();
      if (name?.trim() === categoryName) {
        await categary.click();
        return;
      }
    }
    throw new Error(`Category "${categoryName}" not found`);
  }

  //Product actions
  async addToCardProduct(productName: string) {
    // Click on the product to view its details
    await this.selectProductByName(productName);

    this.page.on("dialog", async (dialog) => {
      if (dialog.message().includes("Product added.")) {
        await dialog.accept();
      }
    });
    // Click the "Add to cart" button
    await this.addToCardButton.click();
  }

  // Verification methods
  async isProductVisible(productName: string) {
    const products = await this.productlink.all();
    for (const product of products) {
      const name = await product.textContent();
      if (name?.trim() === productName) {
        return true;
      }
    }
    return false;
  }

  // Wait methods
  async waitForProductToLoad(): Promise<void> {
    await this.page.waitForSelector("div#tbodyid div.card", { state: "visible" });
  }
}
