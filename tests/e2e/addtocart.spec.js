const { test, expect } = require('../../fixtures/basefixture');
const { logger } = require('../../utils/logger');

test.describe('Product Add to Cart @regression', () => {
  test('opens first product and adds it to the cart', async ({ homePage, productPage, cartPage }) => {
    await homePage.navigate();
    await homePage.openFirstProduct();

    logger.info('Verifying product page loaded');
    await expect(productPage.productTitle).toBeVisible();
    await expect(productPage.addToCartButton).toBeVisible();

    await productPage.addToCart();

    logger.info('Verifying checkout action is visible after adding to cart');
    await expect(cartPage.checkoutAction).toBeVisible();
  });
});