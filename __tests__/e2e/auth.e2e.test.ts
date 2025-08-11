import { test, expect } from '@playwright/test';

test.describe('Authentication Tests', () => {
  test('User can register successfully', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#name', 'Test User');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePassword!123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can login successfully', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePassword!123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User sees error with invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'invaliduser@example.com');
    await page.fill('#password', 'InvalidPassword');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toHaveText('Invalid credentials');
  });
});