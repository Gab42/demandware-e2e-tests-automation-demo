import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Home Page', () => {
  test('should load and display main navigation', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(home.navNewArrivals).toBeVisible();
    await expect(home.navWomens).toBeVisible();
    await expect(home.navMens).toBeVisible();
    await home.openElectronicsDropdown();
    await expect(home.navElectronics).toBeVisible();
  });

  test('should perform a search', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.searchFor('shirt');
    await expect(page).toHaveURL(/search/);
    await expect(page.locator('h1')).toContainText(/search/i);
  });

  test('should open login page', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.openLogin();
    await expect(page).toHaveURL(/Login-Show/);
  });

  test('should open cart page', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.openCart();
    await expect(page).toHaveURL(/cart/);
  });
});
