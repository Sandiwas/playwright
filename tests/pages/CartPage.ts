import { Page, Locator, expect } from "@playwright/test";
import { test } from "node:test";

export class CartPage {
  private readonly page: Page;

  private readonly productRows: Locator;
  private readonly productNameCell: Locator;
  private readonly productPriceCell: Locator;
  private readonly placeOrderButton: Locator;
  private readonly totalPrice: Locator;
  private readonly deleteButtons: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productRows = this.page.locator("#tbodyid tr");
    this.productNameCell = this.page.locator("#tbodyid tr td:nth-child(2)");
    this.productPriceCell = this.page.locator("#tbodyid tr td:nth-child(3)");
    this.placeOrderButton = this.page.locator("button:has-text('Place Order')");
    this.totalPrice = this.page.locator("#totalp");
    this.deleteButtons = this.page.locator("#tbodyid tr td:last-child a");
  }

  async isProductInCart(productName: string): Promise<boolean> {
    await this.page.waitForTimeout(2000);
    const products = await this.productNameCell.all();

    for (const product of products) {
      const name = (await product.textContent())?.trim();
      if (name === productName) {
        return true;
      }
    }
    return false;
  }

  async getProductName(): Promise<string[]> {
    const products = await this.productNameCell.all();
    const names: string[] = [];
    for (const product of products) {
      const name = (await product.textContent())?.trim() || " ";
      names.push(name);
    }
    return names;
  }

  async getProductPrices(): Promise<number[]> {
    const priceElement = await this.productPriceCell.all();
    const prices: number[] = [];
    for (const price of priceElement) {
      const privceText = (await price.textContent())?.trim() || "0";
      prices.push(parseFloat(privceText));
    }
    return prices;
  }

  // Cart management methods

  // Checkout methods
  async proceedToCheckout() {
    await this.placeOrderButton.click();
  }

  async getTotalCartValue() {
    const totalText = await this.totalPrice.textContent();
    return parseFloat(totalText?.trim() || "0");
  }

  // Count methods
  async grtProductCount(productName: string): Promise<number> {
    const productNames = await this.getProductName();
    return productNames.filter((name) => name === productName).length;
  }
  // Wait methods
  async waitForCartToLoad() {
    await this.page.waitForSelector("#tbodyid tr", { state: "visible" });
  }
  // Wait methods
  async waitForCartToEmpty() {
    await this.page.waitForSelector("#tbodyid tr", { state: "hidden" });
  }

  async removeProductFromCart(productName: string) {
    const rows = await this.productRows.all();

    for (const row of rows) {
      const name = (await row.locator("td:nth-child(2)").textContent())?.trim();

      if (name === productName) {
        await row.locator("td:last-child a").click();
        await this.page.waitForTimeout(500);
      }
    }
  }
}
