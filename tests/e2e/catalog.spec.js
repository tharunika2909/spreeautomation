const { test, expect } = require('../../fixtures/basefixture');
const { logger } = require('../../utils/logger');

test.describe('Catalog Sorting Flow @regression', () => {
  test('sorts products on Shop All page and renders results', async ({
    page,
    homePage,
  }) => {
    await homePage.navigate();

    logger.step('Navigating to Shop All catalog');
    await page
      .getByRole('link', { name: /shop all/i })
      .first()
      .click();

    await expect(page).toHaveURL(/products/i);

    const productCards = page.locator('a[href*="/products/"]');
    await expect(productCards.first()).toBeVisible({ timeout: 10000 });

    logger.step('Applying Price: Low to High sort');
    const sortDropdown = page
      .getByLabel(/sort/i)
      .or(page.locator('select[name*="sort" i]'))
      .or(page.getByRole('button', { name: /sort/i }))
      .first();

    await expect(sortDropdown).toBeVisible({ timeout: 10000 });

    const tagName = await sortDropdown.evaluate((el) => el.tagName.toLowerCase());
    if (tagName === 'select') {
      await sortDropdown.selectOption({ label: /price.*low|low.*high/i });
    } else {
      await sortDropdown.click();
      await page
        .getByRole('link', { name: /price.*low|low.*high/i })
        .or(page.getByRole('option', { name: /price.*low|low.*high/i }))
        .or(page.getByText(/price.*low.*high/i))
        .first()
        .click();
    }

    await expect(productCards.first()).toBeVisible({ timeout: 10000 });
    const count = await productCards.count();
    logger.info(`Visible products after sorting: ${count}`);
    expect(count).toBeGreaterThan(0);
  });
});