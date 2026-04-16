import { Page } from '@playwright/test';
import { TIMEOUTS } from './constants';

/**
 * Helper functions for common test operations
 */

/**
 * Wait for element to be visible and return it
 */
export async function waitForElement(page: Page, locator: string, timeout: number = TIMEOUTS.medium) {
  try {
    await page.waitForSelector(locator, { timeout });
    return page.locator(locator);
  } catch (error) {
    throw new Error(`Element not found with locator: ${locator}`);
  }
}

/**
 * Click an element safely with wait
 */
export async function clickElement(page: Page, locator: string) {
  const element = await waitForElement(page, locator);
  await element.click();
}

/**
 * Fill input field with text
 */
export async function fillInput(page: Page, locator: string, text: string) {
  const element = await waitForElement(page, locator);
  await element.clear();
  await element.fill(text);
}

/**
 * Get text from an element
 */
export async function getText(page: Page, locator: string): Promise<string> {
  const element = await waitForElement(page, locator);
  return (await element.textContent()) || '';
}

/**
 * Check if element exists
 */
export async function elementExists(page: Page, locator: string): Promise<boolean> {
  try {
    await page.waitForSelector(locator, { timeout: 2000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Get page title
 */
export async function getPageTitle(page: Page): Promise<string> {
  return await page.title();
}

/**
 * Wait for navigation to complete
 */
export async function waitForNavigation(page: Page, action: () => Promise<void>) {
  await Promise.all([page.waitForLoadState('networkidle'), action()]);
}

/**
 * Check if error message is displayed
 */
export async function hasErrorMessage(page: Page): Promise<boolean> {
  try {
    await page.waitForSelector('[class*="error"], [class*="alert-danger"]', { timeout: 2000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Wait and check if success message appears
 */
export async function hasSuccessMessage(page: Page, timeout: number = TIMEOUTS.medium): Promise<boolean> {
  try {
    await page.waitForSelector('[class*="success"], [class*="alert-success"]', { timeout });
    return true;
  } catch {
    return false;
  }
}

/**
 * Get value from input field
 */
export async function getInputValue(page: Page, locator: string): Promise<string> {
  const element = await waitForElement(page, locator);
  return (await element.inputValue()) || '';
}

/**
 * Check if element is visible
 */
export async function isElementVisible(page: Page, locator: string): Promise<boolean> {
  try {
    return await page.locator(locator).isVisible({ timeout: 2000 });
  } catch {
    return false;
  }
}

/**
 * Check if element is enabled
 */
export async function isElementEnabled(page: Page, locator: string): Promise<boolean> {
  try {
    return await page.locator(locator).isEnabled();
  } catch {
    return false;
  }
}

/**
 * Wait for page to have specific URL
 */
export async function waitForURL(page: Page, urlPattern: string | RegExp) {
  await page.waitForURL(urlPattern);
}

/**
 * Get current page URL
 */
export async function getCurrentUrl(page: Page): Promise<string> {
  return page.url();
}

/**
 * Handle alert/dialog if it appears
 */
export async function handleAlert(page: Page, accept: boolean = true) {
  page.once('dialog', async (dialog: any) => {
    if (accept) {
      await dialog.accept();
    } else {
      await dialog.dismiss();
    }
  });
}

/**
 * Wait for new page (for handling new tabs)
 */
export async function waitForNewPage(context: any, action: () => Promise<void>) {
  const [newPage] = await Promise.all([context.waitForEvent('page'), action()]);
  return newPage;
}

/**
 * Clear all cookies
 */
export async function clearCookies(page: Page) {
  await page.context().clearCookies();
}

/**
 * Get all cookies
 */
export async function getCookies(page: Page) {
  return page.context().cookies();
}
