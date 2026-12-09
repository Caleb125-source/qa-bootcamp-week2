import { expect, type APIRequestContext, type TestInfo } from '@playwright/test';

// Small helpers for the Toolshop cart API.
// Each one checks its own status code, so a failing call is reported where it happens
// instead of causing a confusing error later in the test.

// the API lives on a different host from the UI site, so it has its own setting in .env.
// playwright.config.ts already checks this before any test runs, but this file can be
// imported from elsewhere too. Without this check, a missing .env would turn every URL
// into "undefined/carts", and the tests would fail with confusing network errors.
const apiUrl = process.env.API_URL;
if (!apiUrl) {
  throw new Error('API_URL is not set. Copy .env.example to .env (see the README).');
}

// exported so the specs use this checked value instead of reading process.env themselves
export const API_URL: string = apiUrl;

export type Product = { id: string; name: string };

// Product ids change whenever the shop data is reset, so look the product up by name every time
export async function findProductByName(request: APIRequestContext, name: string): Promise<Product> {
  const response = await request.get(`${API_URL}/products/search`, { params: { q: name } });
  expect(response.status()).toBe(200);

  const products: Product[] = (await response.json()).data;
  const product = products.find(p => p.name === name);
  expect(product, `a product named "${name}" should exist in the shop`).toBeDefined();
  return product!;
}

export async function createCart(request: APIRequestContext): Promise<string> {
  const response = await request.post(`${API_URL}/carts`);
  expect(response.status()).toBe(201);

  const { id } = await response.json();
  expect(id).toBeTruthy();
  return id;
}

export async function addToCart(request: APIRequestContext, cartId: string, productId: string, quantity: number) {
  const response = await request.post(`${API_URL}/carts/${cartId}`, {
    data: { product_id: productId, quantity },
  });
  expect(response.status()).toBe(200);
}

export async function deleteCart(request: APIRequestContext, cartId: string) {
  const response = await request.delete(`${API_URL}/carts/${cartId}`);
  expect(response.status(), `cart ${cartId} should be deleted`).toBe(204);
}

// For afterEach: deletes the test's cart without hiding the reason the test failed.
// - If the test passed, a failed delete is a real problem, so the error is thrown
//   and the test is reported as failed.
// - If the test had already failed, the delete error is only logged. The report then
//   shows the original failure as the cause, not the cleanup that came after it.
export async function cleanUpCart(request: APIRequestContext, cartId: string, testInfo: TestInfo) {
  try {
    await deleteCart(request, cartId);
  } catch (error) {
    const testAlreadyFailed = testInfo.status !== testInfo.expectedStatus;
    if (!testAlreadyFailed) throw error;

    // log only the message: the full error object is long and would bury the test's real failure
    const reason = error instanceof Error ? error.message.split('\n')[0] : String(error);
    console.warn(`Cleanup: could not delete cart ${cartId} after the test failed (${reason}). Delete it by hand if needed.`);
  }
}
