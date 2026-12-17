const { test, expect } = require('../../fixtures/basefixture');
const { logger } = require('../../utils/logger');

test.describe('Shopping Cart Flows @regression', () => {
  test('adds a product and removes it from the cart', async ({ homePage, productPage, cartPage }) => {
    await homePage.navigate();
    await homePage.openFirstProduct();
    await productPage.addToCart();

    await expect(cartPage.checkoutAction).toBeVisible();

    if (await cartPage.removeButton.isVisible()) {
      await cartPage.removeItem();
      logger.info('Verifying empty cart message');
      await expect(cartPage.emptyCartMessage).toBeVisible();
    } else {
      logger.warn('Remove button not visible in the current cart view');
    }
  });
});