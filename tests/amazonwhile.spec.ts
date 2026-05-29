import { test } from '@playwright/test';
 
test('Print dropdown values - Method 3', async ({ page }) => {
 
    await page.goto('https://www.amazon.com/');
    await page.locator("//select[@id='searchDropdownBox']").click();
    await page.fill("//input[@id='twotabsearchtextbox']", "soap");
    await page.keyboard.press('Enter');
    

    const dropdownOptions = page.locator("//select[@name='url']/option");
    const count = await dropdownOptions.count();
    console.log(count);
    let i = 0;
    while(i < count) {
        const value = await dropdownOptions.nth(i).textContent();
        console.log(value);
        i++;
    }
    await page.waitForTimeout(2000);
    await page.locator("//span[@class='a-button-text a-declarative']").click();

    const dropdownOptions1 = page.locator("//ul[@role='listbox']/li");
    const count1 = await dropdownOptions1.count();
    console.log(count1);
    let j = 0;
    while (j < count1) {
        const value1 = await dropdownOptions1.nth(j).textContent();
        console.log(value1);
        j++;
    }
    await page.waitForTimeout(5000);

 
});