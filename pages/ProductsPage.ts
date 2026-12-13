import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartLink: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly placeOrderLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('Search Product');
    this.searchButton = page.locator('#submit_search');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
    this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');
    this.placeOrderLink = page.getByRole('link', { name: 'Place Order' });
  }

  async goto() {
    await this.page.goto('/products');
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await expect(this.page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
  }

  async addProductToCartByIndex(index: number = 0) {
    const productCard = this.page.locator('.single-products').nth(index);
    await productCard.hover();
    // Click the visible overlay "Add to cart" button
    await productCard.locator('.product-overlay .add-to-cart').click();
  }

  async completePayment(details: {
    nameOnCard: string;
    cardNumber: string;
    cvc: string;
    expiryMonth: string;
    expiryYear: string;
  }) {
    await this.page.locator('[data-qa="name-on-card"]').fill(details.nameOnCard);
    await this.page.locator('[data-qa="card-number"]').fill(details.cardNumber);
    await this.page.locator('[data-qa="cvc"]').fill(details.cvc);
    await this.page.locator('[data-qa="expiry-month"]').fill(details.expiryMonth);
    await this.page.locator('[data-qa="expiry-year"]').fill(details.expiryYear);
    await this.page.getByRole('button', { name: 'Pay and Confirm Order' }).click();
  }
}
