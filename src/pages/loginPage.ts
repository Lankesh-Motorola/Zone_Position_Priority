import { Page } from '@playwright/test';
import { LOGIN_PAGE_LOCATORS } from '../utils/locators';
import { VALID_CREDENTIALS, LOGIN_URL } from '../utils/constants';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get usernameInput() { return this.page.locator(LOGIN_PAGE_LOCATORS.usernameInput); }
  get passwordInput() { return this.page.locator(LOGIN_PAGE_LOCATORS.passwordInput); }
  get signOnBtn() { return this.page.locator(LOGIN_PAGE_LOCATORS.signOnButton); }
  
  get errorMsg() { 
    return this.page.locator('text=/invalid|incorrect|failed|error/i').first();
  }

  async navigate() {
    await this.page.goto(LOGIN_URL);
    await this.page.waitForLoadState('load');
  }

  async login(username: string = VALID_CREDENTIALS.username, password: string = VALID_CREDENTIALS.password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signOnBtn.click();
    await this.page.waitForLoadState('load');
  }
}