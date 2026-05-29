import { test, expect } from '@playwright/test';
test.only('has title', async ({ page }) => {
  await page.goto('https://rightandbright.vercel.app/');
  await page.locator("//button[@class='nav-link flex items-center gap-1']").click();

  const dropdownOptions1 = page.locator("//ul[@role='listbox']/li");
    const count1 = await dropdownOptions1.count();
    console.log(count1);
    for (let j = 0; j < count1; j++) {
        const value1 = await dropdownOptions1.nth(j).textContent();
        console.log(value1);
    }
    await page.waitForTimeout(5000);
  
  await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
  await page.waitForTimeout(5000);
  

  
});