import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test('C1 Search by name', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();

  // before searching, the list includes products that are not pliers.
  // the check after the search can then only pass if the search really changed the list
  await expect(homePage.productNames.filter({ hasNotText: /pliers/i }).first()).toBeVisible();

  await homePage.searchFor('pliers');

  await expect(homePage.searchCaption).toHaveText('Searched for: pliers');

  // DELIBERATE SEED-DATA DEPENDENCY: the Toolshop seed data has exactly 4 pliers products.
  // Checking the exact count catches a search that returns too few or too many results,
  // which "every name contains pliers" alone would miss.
  // If the shop's seed data changes (for example a fifth pliers product is added),
  // this test will fail on purpose: check the new data, then update the count here.
  // The 4 results fit on one page, so this checks every result, not a sample.
  // An array of patterns checks the count and each name at once, and keeps retrying until the results load.
  const expectedPliersCount = 4;
  await expect(homePage.productNames).toHaveText(Array(expectedPliersCount).fill(/pliers/i));
});
