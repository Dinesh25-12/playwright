import { test } from '@playwright/test';
 
test('Handle Simple Alert', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
 
  //promise block
  const dialogPromise = page.waitForEvent('dialog');
  await page.locator('#alertBtn').click();
  const dialog = await dialogPromise;
  await dialog.accept();
 
});