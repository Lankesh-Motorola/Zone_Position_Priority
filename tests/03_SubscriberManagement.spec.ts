import { test, expect, Page, BrowserContext } from '@playwright/test';
import { SUBSCRIBER_TEST_DATA } from '../src/utils/testData';
import { loginToWMS } from '../src/utils/loginUtils';
import { CorporateManagementPage } from '../src/pages/corporateManagementPage';

test.describe('WMS CSR - Subscriber Management Creation ', () => {
    let page: Page;
    let context: BrowserContext;

    //Login to WMS before running tests
    test.beforeAll(async ({ browser }) => {
        context = await browser.newContext();
        page = await context.newPage();
        await loginToWMS(page);
    });

    test.afterAll(async () => {
        await context.close();
    });

    //Test each subscriber - check if exists, verify details, go back, then create if not exists
    for (let i = 0; i < SUBSCRIBER_TEST_DATA.length; i++) {
        const subscriber = SUBSCRIBER_TEST_DATA[i];

        test(`TC_${i + 1} - Verify and Create Subscriber: ${subscriber.name} (${subscriber.phoneNumber})`, async () => {
            const corporateManagementPage = new CorporateManagementPage(page);

            // Step 1: Click on Subscriber Management
            console.log(`\n========== Testing Subscriber: ${subscriber.name} ==========`);
            console.log(`Step 1: Navigate to Subscriber Management`);
            await corporateManagementPage.waitForSubscriberManagement();
            await corporateManagementPage.clickSubscriberManagement();
            await corporateManagementPage.autoWaitLoadState('networkidle');

            // Step 2: Enter Email, Phone Number or System ID
            console.log(`Step 2: Enter Phone Number: ${subscriber.phoneNumber}`);
            await corporateManagementPage.enterSubscriberIDWithValue(subscriber.phoneNumber);
            await corporateManagementPage.autoWaitLoadState('networkidle');

            // Step 3: Click on View button
            console.log(`Step 3: Click View button`);
            await corporateManagementPage.clickViewBtn();
            await corporateManagementPage.autoWaitLoadState('networkidle');
            await page.waitForTimeout(2000);

            // Step 4: Check if error message appears (subscriber doesn't exist)
            console.log(`Step 4: Check if subscriber exists`);
            const subscriberNotFound = await corporateManagementPage.isErrorMessageDisplayed();

            if (subscriberNotFound) {
                console.log(`✗ Subscriber NOT found - Error message displayed`);
                console.log(`Step 8: Error message popup confirmed`);
                
                // Step 9: Close error popup and Click Create button
                await page.waitForTimeout(1000);
                await corporateManagementPage.autoWaitLoadState('networkidle');
                
                console.log(`Step 9: Click Create button`);
                await corporateManagementPage.clickCreateSubscriberBtn();
                await page.waitForTimeout(1000);
                await corporateManagementPage.autoWaitLoadState('networkidle');

                // Step 10: Enter the required details and create the subscriber
                console.log(`Step 10: Enter required details and create subscriber`);
                await corporateManagementPage.createSubscriberWithData(
                    subscriber.phoneNumber,
                    subscriber.name,
                    subscriber.corporateName
                );

                console.log(`✓ Subscriber '${subscriber.name}' created successfully`);
            } else {
                console.log(`✓ Subscriber FOUND - No error message`);
                
                // Step 5: Verify 'Details' in the landing page
                console.log(`Step 5: Verify 'Details' page visible`);
                await corporateManagementPage.verifyDetailsPageVisible();
                console.log(`✓ Details page verified`);

                // Step 6: Click back button (class="ic_back")
                console.log(`Step 7: Click back button`);
                await corporateManagementPage.clickBackButton();
                await corporateManagementPage.autoWaitLoadState('networkidle');
                console.log(`✓ Navigated back from Details page`);
            }

            console.log(`========== Test completed for ${subscriber.name} ==========\n`);
        });
    }
});

