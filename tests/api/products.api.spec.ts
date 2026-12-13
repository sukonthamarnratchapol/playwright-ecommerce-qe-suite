import { test, expect } from '@playwright/test';

test.describe('REST API Validation - Products & Search', () => {
  test('GET /api/productsList returns valid product catalog schema', async ({ request }) => {
    const response = await request.get('/api/productsList');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    // Validate schema of the first product item
    const firstProduct = body.products[0];
    expect(firstProduct).toMatchObject({
      id: expect.any(Number),
      name: expect.any(String),
      price: expect.any(String),
      brand: expect.any(String),
      category: {
        usertype: { usertype: expect.any(String) },
        category: expect.any(String),
      },
    });
  });

  test('POST /api/searchProduct filters products accurately', async ({ request }) => {
    const response = await request.post('/api/searchProduct', {
      form: { search_product: 'tshirt' },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('POST /api/searchProduct without search_product parameter returns 400 in payload', async ({ request }) => {
    const response = await request.post('/api/searchProduct');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe('Bad request, search_product parameter is missing in POST request.');
  });
});
