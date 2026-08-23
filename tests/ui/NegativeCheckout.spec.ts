import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { users, products, errorMessages } from '../data/testData';

test('Checkout Page Fields Required', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login(users.standard.username, users.standard.password);
  await inventory.addToCart(products.backpack);
  await inventory.openCart();
  await cart.checkout();

  // Submit with no fields filled in
  await checkout.continueToOverview();

  await expect(checkout.errorMessage).toContainText(errorMessages.firstNameRequired);
});