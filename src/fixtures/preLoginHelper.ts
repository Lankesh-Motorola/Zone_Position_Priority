import { Page, BrowserContext, expect } from '@playwright/test';
import { LoginFixture } from './loginFixture';
import * as fs from 'fs';

/**
 * PreLoginHelper - Handles login session management across all spec files
 * 
 * Ensures only ONE login happens across the entire test suite:
 * 1. Checks if auth file exists (created by auth.setup.spec.ts)
 * 2. If yes: Uses existing session, navigates to dashboard
 * 3. If no: Performs fresh login and navigates
 */
export class PreLoginHelper {
  private authFilePath = 'playwright/.auth/user.json';

  /**
   * Initialize login session with smart logic
   * - Uses existing auth if available (already loaded via storageState in context.newPage())
   * - Performs fresh login if auth doesn't exist
   * - Ensures page loads properly after auth
   */
  async ensureLoggedIn(page: Page, context?: BrowserContext): Promise<void> {
    const hasAuth = fs.existsSync(this.authFilePath);

    if (hasAuth) {
      console.log('✅ Auth session found! Using existing login...');
      // Auth already loaded via storageState at context creation
      // Navigate to csrkodiak root - app will load dashboard based on auth
      await page.goto('https://wms-dev-automtn.msiidcitgcloud.com/csrkodiak/', { waitUntil: 'domcontentloaded' });
      await page.waitForLoadState('networkidle');
    } else {
      console.log('⚠️ No auth session found! Performing fresh login...');
      const loginFixture = new LoginFixture(page);
      await loginFixture.performLogin();

      if (context) {
        // Save the new auth session for next runs
        await context.storageState({ path: this.authFilePath });
      }
    }

    // Ensure page is actually loaded (not blank or error page)
    await expect(page).not.toHaveURL('about:blank', { timeout: 10000 });
  }

  /**
   * Check if auth file exists without modifying state
   */
  hasValidAuth(): boolean {
    return fs.existsSync(this.authFilePath);
  }

  /**
   * Clear auth file (for fresh login scenarios)
   */
  clearAuth(): void {
    if (fs.existsSync(this.authFilePath)) {
      fs.unlinkSync(this.authFilePath);
      console.log('⚠️ Auth session cleared');
    }
  }
}
