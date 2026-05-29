import { test } from '@playwright/test';
import {
  SauceDemoCartPage,
  SauceDemoCheckoutPage,
  SauceDemoCompletePage,
  SauceDemoLoginPage,
  SauceDemoOverviewPage,
  SauceDemoProductsPage,
} from './pages/sauceDemoPages';

test('Saucedemo End to End', async ({ page }) => {
  const loginPage = new SauceDemoLoginPage(page);
  const productsPage = new SauceDemoProductsPage(page);
  const cartPage = new SauceDemoCartPage(page);
  const checkoutPage = new SauceDemoCheckoutPage(page);
  const overviewPage = new SauceDemoOverviewPage(page);
  const completePage = new SauceDemoCompletePage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await productsPage.expectTitle();
  await productsPage.sortLowToHigh();
  await productsPage.addProductByIndex(2);
  await productsPage.openCart();

  await cartPage.expectTitle();
  await cartPage.checkout();

  await checkoutPage.expectTitle();
  await checkoutPage.fillUserInformation('Sandesh', 'G', '07304');
  await checkoutPage.continue();

  await overviewPage.expectTitle();
  await overviewPage.finish();

  await completePage.expectTitle();
  await completePage.backToProducts();
});
 