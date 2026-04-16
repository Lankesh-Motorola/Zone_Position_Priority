import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/loginPage';
import { VALID_CREDENTIALS } from '../src/utils/constants';
import { STORAGE_STATE } from '../playwright.config';

setup('authenticate', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    try {
        // 1. Navigate to login page
        await page.goto('/csrkodiak/login', { waitUntil: 'domcontentloaded', timeout: 30000 });
        
        // 2. Create LoginPage instance and perform login
        const loginPage = new LoginPage(page);
        await loginPage.login(VALID_CREDENTIALS.username, VALID_CREDENTIALS.password);
        
        // 3. Wait for navigation to complete
        await page.waitForLoadState('networkidle');
        
        // 4. Save authentication state
        await context.storageState({ path: STORAGE_STATE });
        console.log('Authentication successful and state saved');
    } finally {
        await context.close();
    }
});