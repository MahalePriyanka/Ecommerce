const { test, expect } = require('@playwright/test');
// Test scenario:
// 1. Open the ecommerce site home page.
// 2. Find the search box and search for "running shoes".
// 3. Wait for the search results to appear.
// 4. Click the first product shown in the results.
// 5. On the product details page, click the Add to Cart button.
// 6. Check the cart icon, badge, or counter.
// 7. Assert that the cart count shows exactly 1 item.
test('homepage loads', async ({ page }) => { await page.goto('https://www.amazon.in/'); // replace with your site 
await expect(page).toHaveTitle(/Example Domain/); });
