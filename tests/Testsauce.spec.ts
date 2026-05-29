import { test, expect } from '@playwright/test';
test.only('has title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill("//input[@id='user-name']","standard_user");
  await page.fill("//input[@id='password']","secret_sauce");

  await page.locator("//input[@class='submit-button btn_action']").click();
  
  await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
  await page.waitForTimeout(5000);
  

  
});
// npx playwright test .tests/NewTestcase.spec.ts --headed --workers=1 --project=chromium
