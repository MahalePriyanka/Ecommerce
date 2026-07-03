const { test, expect } = require('@playwright/test');

test('homepage loads', async ({ page }) => { await page.goto('https://example.com'); // replace with your site 
await expect(page).toHaveTitle(/Example Domain/); });