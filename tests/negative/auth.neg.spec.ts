import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import invalidUsers from '../../test-data/users.json';

test.describe('Data-Driven Negative Authentication Tests', () => {
  for (const data of invalidUsers) {
    test(`Login fails gracefully: ${data.scenario}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(data.email, data.password);

      await expect(page.getByText(data.expectedError)).toBeVisible();
    });
  }
});
