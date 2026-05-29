import { test } from '@playwright/test';
 
test('Print dropdown values - Method 3', async ({ page }) => {
 
    await page.goto('https://www.amazon.in/');
    await page.fill("//input[@id='twotabsearchtextbox']", "laptop");
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000);

    let str: string = await page.locator("//div[@class='a-section a-spacing-none s-breadcrumb-header-text']//span[1]").innerText();
    await page.waitForTimeout(2000);
    let strarray: string[] = str.split(" ");
    console.log(strarray);
    console.log(str.indexOf("over"));
    console.log(str[5]);




 
});