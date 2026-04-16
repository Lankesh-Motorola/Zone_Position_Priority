import { Page, BrowserContext, expect } from '@playwright/test';
import { CorporateManagementPage } from '../pages/corporateManagementPage';
import { PTTUserPage } from '../pages/pttUserPage';
import { TEST_CORPORATE_ID } from '../utils/constants';

export class PTTUserFixture {
  async launchPTTUserPage(page: Page, context: BrowserContext, corporateId: string = TEST_CORPORATE_ID) {
    const corpPage = new CorporateManagementPage(page);

    // Navigate to Corporate Management card
    await corpPage.clickCorporateManagement();
    await corpPage.enterCorporateID(corporateId);
    
    // Catch the new tab launch
    const pagePromise = context.waitForEvent('page');
    await corpPage.clickLaunch();
    const newPage = await pagePromise;
    
    // FIX: Explicitly wait for the new application URL to load
    await newPage.waitForURL(/.*cobalt-ngcatui\/index.html#\/cat\/pttuser\/list/, { timeout: 60000 });
    await newPage.waitForLoadState('networkidle');

    const pttUserPage = new PTTUserPage(newPage);
    // Ensure the UI element is visible on the new page
    await expect(pttUserPage.pttUsersText).toBeVisible({ timeout: 30000 });

    return { newPage, pttUserPage };
  }
}