const { test, expect } = require('../../fixtures/basefixture');
const { logger } = require('../../utils/logger');
const { generateCheckoutData } = require('../../utils/helpers');

test.describe('Guest Checkout Flow @regression', () => {
  test('adds product and navigates to checkout page', async ({
    page,
    homePage,
    productPage,
    cartPage,
    checkoutPage,
  }) => {
    const checkoutData = generateCheckoutData();

    await homePage.navigate();
    await homePage.openFirstProduct();
    await productPage.addToCart();

    logger.info('Proceeding to checkout');
    await expect(cartPage.checkoutAction).toBeVisible();
    await cartPage.checkoutAction.click();

    await expect(page).toHaveURL(/checkout/i);
    logger.info(`Using generated email: ${checkoutData.email}`);
    await checkoutPage.fillShippingDetails(checkoutData);
  });
});