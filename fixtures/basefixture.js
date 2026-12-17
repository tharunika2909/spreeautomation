const base = require('@playwright/test');
const { HomePage } = require('../pages/homepage');
const { ProductPage } = require('../pages/productpage');
const { CartPage } = require('../pages/cartpage');

exports.test = base.test.extend({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

exports.expect = base.expect;