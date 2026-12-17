const { logger } = require('../utils/logger');

class ProductPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.productTitle = page.locator('h1').first();
    this.addToCartButton = page.getByRole('button', { name: /add to cart/i }).first();
    this.cartLink = page.getByRole('link', { name: /cart/i }).first();
  }

  // Actions
  async addToCart() {
    logger.step('Clicking Add to Cart button');
    await this.addToCartButton.click();
  }

  async openCart() {
    logger.step('Opening shopping cart');
    await this.cartLink.click();
  }
}

module.exports = { ProductPage };