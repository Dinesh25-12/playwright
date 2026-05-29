import { test } from '@playwright/test';
 
test('Print dropdown values - Method 3', async ({ page }) => {
 
    await page.goto('https://testautomationpractice.blogspot.com/');
    const dropdownOptions = page.locator("//select[@id='country']/option");
    const count = await dropdownOptions.count();
    console.log(count);
    for (let i = 0; i < count; i++) {
        const value = await dropdownOptions.nth(i).textContent();
        console.log(value);
    }
 
});