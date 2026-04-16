import { Page, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { VALID_CREDENTIALS } from '../utils/constants';

export class LoginFixture {
  readonly loginPage: LoginPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
  }

  async performLogin(
    username: string = VALID_CREDENTIALS.username,
    password: string = VALID_CREDENTIALS.password
  ) {
    await this.loginPage.navigate();
    await this.loginPage.login(username, password);
    await expect(this.loginPage.page).toHaveTitle(/Welcome|WCSR Tool/i, { timeout: 30000 });
  }

  async gotoLogin() {
    await this.loginPage.navigate();
    await expect(this.loginPage.usernameInput).toBeVisible();
  }
}