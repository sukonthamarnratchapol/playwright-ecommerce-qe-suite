import { test, expect } from '../../fixtures/test-fixtures';

test.describe('Hybrid API + UI Authentication Flow', () => {
  const userPayload = {
    name: 'Ratchapol QE',
    email: `qe_hybrid_${Date.now()}@example.com`,
    password: 'StrongPassword123!',
    title: 'Mr',
    birth_date: '10',
    birth_month: '5',
    birth_year: '1999',
    firstname: 'Ratchapol',
    lastname: 'Test',
    company: 'AviationTech',
    address1: '999 Vibhavadi Rangsit Rd',
    address2: 'Floor 12',
    country: 'India',
    zipcode: '10900',
    state: 'Bangkok',
    city: 'Bangkok',
    mobile_number: '0891234567',
  };

  test('provision user via API, verify UI login, and teardown via API', async ({
    request,
    loginPage,
  }) => {
    // 1. Seed user account via REST API
    const createResponse = await request.post('/api/createAccount', {
      form: userPayload,
    });
    expect(createResponse.status()).toBe(200);
    const createBody = await createResponse.json();
    expect(createBody.responseCode).toBe(201);

    // 2. Authenticate via UI and verify session
    await loginPage.goto();
    await loginPage.login(userPayload.email, userPayload.password);
    await loginPage.verifyLoggedInAs(userPayload.name);

    // 3. Clean up user account via REST API
    const deleteResponse = await request.delete('/api/deleteAccount', {
      form: {
        email: userPayload.email,
        password: userPayload.password,
      },
    });
    expect(deleteResponse.status()).toBe(200);
    const deleteBody = await deleteResponse.json();
    expect(deleteBody.responseCode).toBe(200);
  });
});
