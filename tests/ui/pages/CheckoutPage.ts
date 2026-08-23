import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  get pageTitle() {
    return this.page.locator('[data-test="title"]');
  }

  get completeHeader() {
    return this.page.locator('[data-test="complete-header"]');
  }

  get completeText() {
    return this.page.locator('[data-test="complete-text"]');
  }

  get errorMessage() {
    return this.page.locator('[data-test="error"]');
  }

  async fillInfo(firstName: string, lastName: string, postalCode: string) {
    await this.page.locator('[data-test="firstName"]').fill(firstName);
    await this.page.locator('[data-test="lastName"]').fill(lastName);
    await this.page.locator('[data-test="postalCode"]').fill(postalCode);
  }

  async continueToOverview() {
    await this.page.locator('[data-test="continue"]').click();
  }

  async finish() {
    await this.page.locator('[data-test="finish"]').click();
  }
}