# Spree Commerce E2E Automation Framework

End-to-end UI test automation suite for the [Spree Commerce Demo](https://demo.spreecommerce.org) storefront built with **Playwright (JavaScript)**.

## Features
- **Page Object Model (POM)** architecture with centralized locators
- **Custom Fixtures** (`fixtures/basefixture.js`) for clean dependency injection
- **Custom Logger** (`utils/logger.js`) for structured test step logging
- **Cross-Browser Execution** configured for Chromium and Firefox
- **Debugging Artifacts** with screenshots on failure, video retention, and traces on retry
- **Dynamic Test Data** for guest checkout flows (no hardcoded user credentials required)

## Test Coverage
The suite currently contains **10 tests across 6 spec files**:
- **Smoke Tests** — Storefront availability and core page load
- **Search** — Product search and results validation
- **Catalog Sorting** (`tests/e2e/catalog.spec.js`) — Sorting products on the Shop All page
- **Add to Cart & Cart Management** — Adding items, updating quantities, and removing items
- **Guest Checkout** (`tests/e2e/checkout.spec.js`) — Shipping details entry, progression, and negative validation checks

## Project Structure
```text
spreeautomation/
├── fixtures/
│   └── basefixture.js       # Custom Playwright fixtures
├── pages/
│   └── checkoutpage.js      # Page Object classes (locators & actions)
├── tests/
│   └── e2e/
│       ├── catalog.spec.js
│       ├── checkout.spec.js
│       └── ...
├── utils/
│   └── logger.js            # Centralized step/info logger
├── playwright.config.js     # Browser, reporter & artifact configuration
└── package.json
```

## Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm**

## Setup & Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/tharunika2909/spreeautomation.git
   cd spreeautomation
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests
- **Run all tests (Chromium & Firefox):**
  ```bash
  npx playwright test
  ```
- **Run regression-tagged tests:**
  ```bash
  npx playwright test --grep @regression
  ```
- **Run on a single browser in headed mode:**
  ```bash
  npx playwright test tests/e2e/checkout.spec.js --project=chromium --headed
  ```
- **View the HTML test report:**
  ```bash
  npx playwright show-report
  ```

## Notes
- No `.env` file is required because tests run against the public Spree demo storefront using guest checkout and dynamically generated test data.