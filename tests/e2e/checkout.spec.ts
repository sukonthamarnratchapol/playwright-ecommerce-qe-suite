import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../pages/ProductsPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('E2E Product Search & Checkout Flow', () => {
  const testUser = {
    name: 'Portfolio QE',
    email: `qe_checkout_${Date.now()}@example.com`,
    password: 'Password123!',
    title: 'Mr',
    birth_date: '15',
    birth_month: '6',
    birth_year: '1999',
    firstname: 'Ratchapol',
    lastname: 'QE',
    company: 'TechCorp',
    address1: '123 Sukhumvit Road',
    address2: 'Suite 404',
    country: 'India', // Site dropdown restricts countries to specific presets
    zipcode: '10110',
    state: 'Bangkok',
    city: 'Bangkok',
    mobile_number: '0812345678',
  };

  test.beforeEach(async ({ request }) => {
    const res = await request.post('/api/createAccount', { form: testUser });
    expect(res.status()).toBe(200);
  });

  test.afterEach(async ({ request }) => {
    await request.delete('/api/deleteAccount', {
      form: { email: testUser.email, password: testUser.password },
    });
  });

  test('authenticated user can search, add to cart, and complete checkout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // 1. Login via UI
    await loginPage.goto();
    await loginPage.login(testUser.email, testUser.password);

    // 2. Search & Add Product
    await productsPage.goto();
    await productsPage.searchProduct('Blue Top');
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCartLink.click();

    // 3. Verify Cart & Proceed to Checkout
    await expect(page.getByRole('link', { name: 'Blue Top' })).toBeVisible();
    await productsPage.proceedToCheckoutButton.click();

    // 4. Verify Delivery Address & Place Order
    await expect(page.locator('#address_delivery')).toContainText(testUser.address1);
    await productsPage.placeOrderLink.click();

    // 5. Complete Payment
    await productsPage.completePayment({
      nameOnCard: 'Ratchapol QE',
      cardNumber: '4111111111111111',
      cvc: '123',
      expiryMonth: '12',
      expiryYear: '2028',
    });

    await expect(page.getByText('Order Placed!')).toBeVisible();
    await expect(page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible();
  });
});
