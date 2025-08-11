import { test, expect } from '@playwright/test';

test.describe('User Management Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePassword!123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can update profile', async ({ page }) => {
    await page.goto('/profile');
    await page.fill('#name', 'Updated Test User');
    await page.click('button[type="submit"]');
    await expect(page.locator('.success-message')).toHaveText('Profile updated successfully');
  });

  test('User can view properties', async ({ page }) => {
    await page.goto('/properties');
    const properties = await page.$$('.property-item');
    expect(properties.length).toBeGreaterThan(0);
  });
});