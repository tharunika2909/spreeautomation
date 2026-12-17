const { logger } = require('../utils/logger');

class CartPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.checkoutAction = page
      .getByRole('link', { name: /checkout/i })
      .or(page.getByRole('button', { name: /checkout/i }))
      .first();
    this.removeButton = page
      .getByRole('button', { name: /remove|delete/i })
      .first();
    this.emptyCartMessage = page.getByText(/your cart is empty/i).first();
  }

  // Actions
  async removeItem() {
    logger.step('Removing item from cart');
    await this.removeButton.click();
  }
}

module.exports = { CartPage };