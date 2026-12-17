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
    this.increaseQtyButton = page
      .getByRole('button', { name: /increase|\+|plus/i })
      .first();
    this.quantityInput = page
      .locator('input[type="number"], input[name*="quantity"]')
      .first();
    this.subtotalText = page
      .getByText(/subtotal/i)
      .locator('..')
      .getByText(/\$[\d,]+\.\d{2}/)
      .first();
  }

  // Actions
  async removeItem() {
    logger.step('Removing item from cart');
    await this.removeButton.click();
  }

  async increaseQuantity() {
    logger.step('Increasing item quantity in cart');
    if (await this.increaseQtyButton.isVisible()) {
      await this.increaseQtyButton.click();
    } else {
      await this.quantityInput.fill('2');
      await this.quantityInput.press('Enter');
    }
  }
}

module.exports = { CartPage };