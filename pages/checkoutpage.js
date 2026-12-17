const { logger } = require('../utils/logger');

class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.emailInput = page.getByLabel(/email/i).or(page.getByPlaceholder(/email/i)).first();
    this.firstNameInput = page.getByLabel(/first name/i).first();
    this.lastNameInput = page.getByLabel(/last name/i).first();
    this.addressInput = page.getByLabel(/address/i).first();
    this.cityInput = page.getByLabel(/city/i).first();
    this.zipInput = page.getByLabel(/zip|postal/i).first();
    this.phoneInput = page.getByLabel(/phone/i).first();
    this.saveAndContinueButton = page
      .getByRole('button', { name: /save and continue|continue|next|submit|pay/i })
      .or(page.locator('button[type="submit"], input[type="submit"]'))
      .first();
    this.paymentSection = page.getByText(/payment/i).first();
    this.validationError = page
      .getByText(/required|can't be blank|invalid|please fill|error/i)
      .first();
  }

  // Actions
  async fillShippingDetails(details) {
    logger.step('Filling guest checkout shipping details');
    if (await this.emailInput.isVisible()) {
      await this.emailInput.fill(details.email);
    }
    if (await this.firstNameInput.isVisible()) {
      await this.firstNameInput.fill(details.firstName);
    }
    if (await this.lastNameInput.isVisible()) {
      await this.lastNameInput.fill(details.lastName);
    }
    if (await this.addressInput.isVisible()) {
      await this.addressInput.fill(details.address);
    }
    if (await this.cityInput.isVisible()) {
      await this.cityInput.fill(details.city);
    }
    if (await this.zipInput.isVisible()) {
      await this.zipInput.fill(details.zip);
    }
    if (await this.phoneInput.isVisible()) {
      await this.phoneInput.fill(details.phone);
    }
  }

  async continueToNextStep() {
    logger.step('Clicking Save and Continue');
    await this.saveAndContinueButton.click();
  }
}

module.exports = { CheckoutPage };