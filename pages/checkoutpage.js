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
    await this.emailInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.emailInput.fill(details.email);
    await this.firstNameInput.fill(details.firstName);
    await this.lastNameInput.fill(details.lastName);
    await this.addressInput.fill(details.address);
    await this.cityInput.fill(details.city);
    await this.zipInput.fill(details.zip);
    await this.phoneInput.fill(details.phone);
  }

  async continueToNextStep() {
    logger.step('Clicking Save and Continue');
    await this.saveAndContinueButton.click();
  }
}

module.exports = { CheckoutPage };