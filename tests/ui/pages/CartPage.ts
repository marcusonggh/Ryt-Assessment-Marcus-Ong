import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  get checkoutButton() {
    return this.page.locator('[data-test="checkout"]');
  }

  cartItem(name: string) {
    return this.page.locator('[data-test="inventory-item-name"]', { hasText: name });
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}