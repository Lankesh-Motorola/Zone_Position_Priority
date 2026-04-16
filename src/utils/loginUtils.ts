import { Page, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { VALID_CREDENTIALS } from './constants';

/**
 * Login to WMS/WCSR application
 * @param page - Playwright Page object
 * @param username - Username (optional, uses VALID_CREDENTIALS by default)
 * @param password - Password (optional, uses VALID_CREDENTIALS by default)
 */
export async function loginToWMS(
  page: Page,
  username: string = VALID_CREDENTIALS.username,
  password: string = VALID_CREDENTIALS.password
) {
  const loginPage = new LoginPage(page);
  
  // Navigate to login page
  await loginPage.navigate();
  
  // Perform login
  await loginPage.login(username, password);
  
  // Wait for successful login
  await expect(page).toHaveTitle(/Welcome|WCSR Tool/i, { timeout: 30000 });
}
