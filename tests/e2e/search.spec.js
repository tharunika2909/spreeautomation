const { test, expect } = require('../../fixtures/basefixture');
const { logger } = require('../../utils/logger');
const testData = require('../../data/testdata.json');

test.describe('Product Search @regression', () => {
  test('searches with a valid term and displays results', async ({ page, homePage }) => {
    await homePage.navigate();
    await homePage.searchProduct(testData.search.validTerm);

    logger.info('Verifying search results are displayed');
    await expect(page).toHaveURL(new RegExp(testData.search.validTerm, 'i'));
    await expect(page.getByRole('heading', { name: new RegExp(testData.search.validTerm, 'i') })).toBeVisible();
    await expect(homePage.productLinks.first()).toBeAttached();
  });

  test('searches with an invalid term and shows no results state', async ({ page, homePage }) => {
    await homePage.navigate();
    await homePage.searchProduct(testData.search.invalidTerm);

    logger.info('Verifying no products found message is displayed');
    await expect(page.getByText(/no products found/i).first()).toBeVisible();
  });
});