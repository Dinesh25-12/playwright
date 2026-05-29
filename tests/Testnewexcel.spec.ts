import { expect, test } from '@playwright/test';
import * as path from 'path';
import * as ExcelJS from 'exceljs';
 
test('Download file to Local folder', async ({ page }) => {
  
  const workbook = new ExcelJS.Workbook();
  const filePath = path.resolve(__dirname, '../Testdata/New.xlsx');
  await workbook.xlsx.readFile(filePath);
  const sheet1 = workbook.getWorksheet(1);
  const sheet2 = workbook.getWorksheet(2);
  if (!sheet1) {
  throw new Error('Sheet $ $ $ $. not found');
  }
  if (!sheet2) {
  throw new Error('Sheet $ $ $ $. not found');
  }
  
  const row1 = sheet1.getRow(3);
  const row2 = sheet2.getRow(4);

  const username = row2.getCell(1).text;
  const password = row1.getCell(2).text;
  console.log(username, password);
 
  await page.goto('https://www.saucedemo.com/');
  await page.fill("//input[@id='user-name']",username);
  await page.fill("//input[@id='password']",password);
  await page.click('#login-button');

  
 
 
});
 