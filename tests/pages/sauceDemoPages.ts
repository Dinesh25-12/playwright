import { expect, Locator, Page } from '@playwright/test';

export class SauceDemoLoginPage {
  readonly page: Page;
  readonly userName: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userName = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.userName.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}

export class SauceDemoProductsPage {
  readonly page: Page;
  readonly title: Locator;
  readonly sortSelect: Locator;
  readonly cartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.sortSelect = page.locator('select.product_sort_container');
    this.cartButton = page.locator('#shopping_cart_container');
  }

  async expectTitle() {
    await expect(this.title).toHaveText('Products');
  }

  async sortLowToHigh() {
    await this.sortSelect.selectOption({ value: 'lohi' });
  }

  async addProductByIndex(productIndex: number) {
    const addButton = this.page.locator('.inventory_list > .inventory_item >> nth=${productIndex - 1} button');
    await addButton.click();
    
  }

  async openCart() {
    await this.cartButton.click();
  }
}

export class SauceDemoCartPage {
  readonly page: Page;
  readonly title: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.checkoutButton = page.locator('#checkout');
  }

  async expectTitle() {
    await expect(this.title).toHaveText('Your Cart');
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}

export class SauceDemoCheckoutPage {
  readonly page: Page;
  readonly title: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.postalCode = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
  }

  async expectTitle() {
    await expect(this.title).toHaveText('Checkout: Your Information');
  }

  async fillUserInformation(firstName: string, lastName: string, postalCode: string) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }
}

export class SauceDemoOverviewPage {
  readonly page: Page;
  readonly title: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.finishButton = page.locator('#finish');
  }

  async expectTitle() {
    await expect(this.title).toHaveText('Checkout: Overview');
  }

  async finish() {
    await this.finishButton.click();
  }
}

export class SauceDemoCompletePage {
  readonly page: Page;
  readonly title: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.backToProductsButton = page.locator('#back-to-products');
  }

  async expectTitle() {
    await expect(this.title).toHaveText('Checkout: Complete!');
  }

  async backToProducts() {
    await this.backToProductsButton.click();
  }
}
