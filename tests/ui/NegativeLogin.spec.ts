import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { users, errorMessages } from '../data/testData';

test.describe('Login validation', () => {
  test('Invalid Credential', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('wrong_user', users.standard.password);
    await expect(login.errorMessage).toContainText(errorMessages.invalidLogin);
  });

  test('Locked-Out User', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.lockedOut.username, users.lockedOut.password);
    await expect(login.errorMessage).toContainText(errorMessages.lockedOut);
  });

  test('Username Required', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('', users.standard.password);
    await expect(login.errorMessage).toContainText(errorMessages.usernameRequired);
  });

  test('Password Required', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, '');
    await expect(login.errorMessage).toContainText(errorMessages.passwordRequired);
  });
});