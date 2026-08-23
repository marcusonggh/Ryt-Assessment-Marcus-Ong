import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  get pageTitle() {
    return this.page.locator('[data-test="title"]');
  }

  get inventoryList() {
    return this.page.locator('[data-test="inventory-list"]');
  }

  get cartBadge() {
    return this.page.locator('[data-test="shopping-cart-badge"]');
  }

  async addToCart(productId: string) {
    await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }

  async openCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }
}