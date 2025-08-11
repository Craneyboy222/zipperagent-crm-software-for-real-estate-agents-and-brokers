import { chromium } from 'playwright';

describe('Database End-to-End Tests', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await chromium.launch();
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  test('User should be able to book a demo', async () => {
    await page.goto('http://localhost:3000');
    await page.click('text=Book a Demo');
    await page.fill('input[name="name"]', 'John Doe');
    await page.fill('input[name="email"]', 'john.doe@example.com');
    await page.click('text=Submit');
    const confirmation = await page.textContent('text=Thank you for booking');
    expect(confirmation).toBeTruthy();
  });

  // Additional E2E tests
});