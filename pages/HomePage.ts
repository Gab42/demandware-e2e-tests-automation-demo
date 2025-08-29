
import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly navNewArrivals: Locator;
  readonly navWomens: Locator;
  readonly navMens: Locator;
  readonly navElectronics: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly loginLink: Locator;
  readonly cartLink: Locator;
  readonly consentDialog: Locator;
  readonly consentButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navNewArrivals = page.locator('a#newarrivals');
    this.navWomens = page.locator('a#womens');
    this.navMens = page.locator('a#mens');
    this.navElectronics = page.locator('a#newarrivals-electronics');
    // Use .first() to avoid strict mode violation
    this.searchInput = page.locator('input[placeholder="Search (keywords,etc)"]').first();
  this.searchButton = page.locator('button[name="search-button"]').first();
    this.loginLink = page.locator('a[aria-label="Login to your account"]');
    this.cartLink = page.locator('a.minicart-link');
    this.consentDialog = page.locator('#consent-tracking');
    this.consentButton = page.locator('#consent-tracking button, #consent-tracking .btn-accept');
  }

  async goto() {
    await this.page.goto('https://production.sitegenesis.dw.demandware.net/s/RefArch/home?lang=en_US');
    await this.acceptConsentIfVisible();
  }

  async acceptConsentIfVisible() {
    if (await this.consentDialog.isVisible({ timeout: 2000 })) {
      // Try to click the first button in the consent dialog
      await this.consentButton.first().click();
      await expect(this.consentDialog).not.toBeVisible();
    }
  }

  async searchFor(term: string) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async openLogin() {
    await this.acceptConsentIfVisible();
    await this.loginLink.click();
  }

  async openCart() {
    await this.acceptConsentIfVisible();
    await this.cartLink.click();
  }

  async navigateToNewArrivals() {
    await this.navNewArrivals.click();
  }

  async navigateToWomens() {
    await this.navWomens.click();
  }

  async navigateToMens() {
    await this.navMens.click();
  }

  async openElectronicsDropdown() {
    // Hover over New Arrivals to reveal Electronics
    await this.navNewArrivals.hover();
    await this.page.waitForTimeout(300); // Wait for dropdown animation
  }

  async navigateToElectronics() {
    await this.openElectronicsDropdown();
    await this.navElectronics.click();
  }
}
