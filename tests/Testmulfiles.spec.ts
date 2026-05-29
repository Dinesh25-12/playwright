import { test, expect } from '@playwright/test';
test.only('has title', async ({ page }) => {
  
  await page.goto('https://testautomationpractice.blogspot.com/');
  const filePath = './playwright.config.ts';
  await page.waitForTimeout(5000);
  await page.locator("//input[@id='singleFileInput']").click();
  await page.locator("//input[@id='singleFileInput']").setInputFiles(filePath);
  await page.locator("//button[contains(text(),'Upload Single File')]").click();
  await page.locator("//input[@id='multipleFilesInput']").setInputFiles([   './playwright.config.ts',   './screenshots/homepage.png',   './screenshots/logo.png']);
  await page.locator("//button[contains(text(),'Upload Multiple Files')]").click();
  await page.waitForTimeout(3000);
});