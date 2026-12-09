import { test, expect } from '@playwright/test';
// the API lives on a different host from the UI site, so it has its own setting in .env
// (a bare '/products' would go to the UI site's baseURL).
// API_URL comes from the helper, which stops with a clear message if it isn't set
import { API_URL } from '../helpers/cart-api';

type Product = { id: string; name: string; price: number };

test('GET /products with no page returns the first page of products', async ({ request }) => {
  const response = await request.get(`${API_URL}/products`);

  // check the status first: if it fails, the report shows the status code
  // instead of a confusing JSON parse error further down
  expect(response.status()).toBe(200);

  const body = await response.json();

  // current_page only echoes the page that was asked for (page=999 gives 999 and no products),
  // so on its own it proves nothing about the products. The checks below look at the products themselves.
  expect(body.current_page).toBe(1);

  // the page must hold products: an empty or missing list would mean the catalogue is broken.
  // the list check comes first, so a missing "data" fails with a clear message
  expect(Array.isArray(body.data), 'data should be a list of products').toBe(true);
  expect(body.data.length, 'page 1 should not be empty').toBeGreaterThan(0);

  // every product needs the fields the cart tests and Cucumber steps use.
  // types, not values: names and prices change when the shop data is reseeded
  for (const product of body.data) {
    expect(product).toEqual(expect.objectContaining({
      id: expect.any(String),
      name: expect.any(String),
      price: expect.any(Number),
    }));
  }

  // "no page" must mean page 1: ask for page 1 explicitly and expect the same products in the same order
  const page1Response = await request.get(`${API_URL}/products`, { params: { page: 1 } });
  expect(page1Response.status()).toBe(200);
  const page1 = await page1Response.json();

  expect(
    body.data.map((p: Product) => p.id),
    'the default request should return the same products as ?page=1',
  ).toEqual(page1.data.map((p: Product) => p.id));
});
