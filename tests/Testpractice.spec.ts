import { test, expect } from '@playwright/test';
import * as fs from 'fs';
 
// Reading JSON file
const jsonData = fs.readFileSync('./Testdata/sample2.json', 'utf-8');
const jfile = JSON.parse(jsonData);


test.only('has title', async ({ page }) => {

  const username = jfile.users[0].name;
  const useremail = jfile.users[1].email;
  const userphone = jfile.users[0].phone;
  const useraddress = jfile.users[1].address;
 
  await page.goto('https://testautomationpractice.blogspot.com/');
    await page.fill("//input[@id='name']", username);
    await page.fill("//input[@id='email']", useremail);
    await page.fill("//input[@id='phone']", userphone);
    await page.fill("//textarea[@id='textarea']", useraddress);
    

    await page.waitForTimeout(3000);


  
  // await page.goto('https://testautomationpractice.blogspot.com/');
  // await page.fill("//input[@id='name']","Dinesh Neela");
  // await page.fill("//input[@id='email']","dineshneela2512@gmail.com");
  // await page.fill("//input[@id='phone']","7093479561");
  // await page.fill("//textarea[@id='textarea']","Ramayampet,Medak,502101");
  // await page.locator('input[type="radio"][value="male"]').check();
  // await page.waitForTimeout(5000);
  // await page.locator('input[type="checkbox"][value="monday"]').check();
  // await page.locator('input[type="checkbox"][value="wednesday"]').check();
  // await page.waitForTimeout(5000);
  // await page.selectOption("//select[@id='country']","uk");
  // await page.waitForTimeout(5000);
  
});