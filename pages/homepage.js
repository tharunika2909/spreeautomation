const { logger } = require('../utils/logger');

class HomePage {
  constructor(page) {
    this.page = page;

    // Locators
    this.shopAllLink = page.getByRole('link', { name: 'Shop All' }).first();
    this.searchButton = page.getByRole('button', { name: /search/i }).first();
    this.searchInput = page.getByPlaceholder(/search/i).first();
    this.cartLink = page.getByRole('link', { name: /cart/i }).first();
    this.productLinks = page.locator('a[href*="/products/"]');
  }

  // Actions
  async navigate(path = '/us/en') {
    logger.step(`Navigating to ${path}`);
    await this.page.goto(path);
  }

  async clickShopAll() {
    logger.step('Clicking Shop All link');
    await this.shopAllLink.click();
  }

  async openFirstProduct() {
    logger.step('Opening the first visible product');
    await this.productLinks.first().click();
  }
  async searchProduct(term) {
    logger.step(`Searching for product: "${term}"`);
    await this.searchButton.click();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }
}

module.exports = { HomePage };