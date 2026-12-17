const { test, expect } = require('../../fixtures/basefixture');
const { logger } = require('../../utils/logger');

test.describe('Spree Home Page @smoke', () => {
  test('loads storefront and displays products', async ({ page, homePage }) => {
    await homePage.navigate();

    logger.info('Verifying homepage title and product visibility');
    await expect(page).toHaveTitle(/Spree/i);
    await expect(homePage.productLinks.first()).toBeVisible();
  });

  test('navigates to Shop All catalog', async ({ page, homePage }) => {
    await homePage.navigate();
    await homePage.clickShopAll();

    logger.info('Verifying products page loaded');
    await expect(page).toHaveURL(/products/i);
    await expect(homePage.productLinks.first()).toBeVisible();
  });
});