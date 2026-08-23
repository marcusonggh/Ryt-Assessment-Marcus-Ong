import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { users, products, checkoutInfo } from '../data/testData';

test('Happy Flow', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // 1. Navigate to login page
  await login.goto();

  // 2. Log in
  await login.login(users.standard.username, users.standard.password);

  // 3. Verify products page loads
  await expect(inventory.pageTitle).toContainText('Products');
  await expect(inventory.inventoryList).toBeVisible();
  await expect(inventory.cartBadge).not.toBeVisible();

  // 4. Add a product to the cart
  await inventory.addToCart(products.backpack);
  await expect(inventory.cartBadge).toContainText('1');

  // 5. Open the cart and verify the correct item is listed
  await inventory.openCart();
  await expect(cart.cartItem('Sauce Labs Backpack')).toBeVisible();

  // 6. Proceed to checkout and fill in required details
  await cart.checkout();
  await checkout.fillInfo(checkoutInfo.firstName, checkoutInfo.lastName, checkoutInfo.postalCode);
  await checkout.continueToOverview();
  await expect(checkout.pageTitle).toContainText('Checkout: Overview');

  // 7. Complete the purchase
  await checkout.finish();

  // 8. Validate the success/confirmation message
  await expect(checkout.completeHeader).toContainText('Thank you for your order!');
  await expect(checkout.completeText).toContainText(
    'Your order has been dispatched, and will arrive just as fast as the pony can get there!'
  );
  await expect(checkout.pageTitle).toContainText('Checkout: Complete!');
});