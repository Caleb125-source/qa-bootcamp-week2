import { test, expect } from '@playwright/test';

const BUG_VARIANT_URL = 'https://with-bugs.practicesoftwaretesting.com/#/';

test.afterEach(async ({ page }) => {
  await page.goto(BUG_VARIANT_URL);
  await page.evaluate(() => sessionStorage.removeItem('cart'));
  await page.reload();
});

test('ATC-006 investigates Claw Hammer quantity and line-total consistency', async ({ page }) => {
  await page.goto(BUG_VARIANT_URL);
  await page.evaluate(() => sessionStorage.removeItem('cart'));
  await page.reload();

  await page.locator('[data-test="search-query"]').fill('Claw Hammer');
  await page.locator('[data-test="search-submit"]').click();

  const clawHammerResult = page.getByRole('link', {
    name: /^ECO Claw Hammer CO₂:/,
  });
  await expect(clawHammerResult).toHaveCount(1);
  await clawHammerResult.click();

  await expect(page).toHaveURL(/#\/product\/[^/]+$/);
  await expect(page.getByRole('heading', { name: 'Claw Hammer', exact: true })).toBeVisible();

  const quantityInput = page.locator('[data-test="quantity"]');
  await quantityInput.fill('2');
  await expect(quantityInput).toHaveValue('2');
  await page.locator('[data-test="add-to-cart"]').click();

  await page.locator('[data-test="nav-cart"]').click();
  await expect(page).toHaveURL(/#\/checkout$/);

  const cartRow = page.locator('table tbody tr').filter({
    has: page.locator('[data-test="product-title"]', { hasText: /^Claw Hammer$/ }),
  });

  await expect(cartRow).toHaveCount(1);
  await expect(cartRow.locator('[data-test="product-title"]')).toHaveText('Claw Hammer');
  await expect(cartRow.locator('[data-test="product-quantity"]')).toHaveValue('2');
  await expect(cartRow.locator('[data-test="product-price"]')).toHaveText('$11.48');
  await expect(page.locator('[data-test="cart-total"]')).toHaveText('$22.96');
  await expect(cartRow.locator('[data-test="line-price"]')).toHaveText('$22.96');
});
