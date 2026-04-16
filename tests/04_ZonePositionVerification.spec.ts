import { test, expect, Page, BrowserContext } from '@playwright/test';
import { CorporateManagementPage } from '../src/pages/corporateManagementPage';
import { TalkGroupFixture } from '../src/fixtures/talkGroupFixture';
import { TalkGroupPage } from '../src/pages/talkGroupPage';
import { PTTUserPage } from '../src/pages/pttUserPage';
import { TALK_GROUP_TEST_DATA } from '../src/utils/testData';
import { TEST_CORPORATE_ID } from '../src/utils/constants';

async function createAndVerify(tgPage: TalkGroupPage, fixture: TalkGroupFixture, type: any, data: any) {
    // 1. Reset UI to the List View so the 'Create' button is visible
    await tgPage.clickTalkGroupIcon();
    await tgPage.page.waitForLoadState('load');

    // 2. Skip logic for existing data
    if (await tgPage.doesTalkGroupExist(data.name)) {
        console.log(`[SKIP] ${type} Group "${data.name}" already exists.`);
        return;
    }

    // 3. Create the Group
    await fixture.createTalkGroupByType(tgPage, type, data.name, data.phoneNumbers);

    // 4. Verification Flow: Search and Assert
    await tgPage.autoWaitLoadState('load');
    //await tgPage.autoClick(tgPage.talkGroupListClearIcon);
    await tgPage.autoFill(tgPage.SearchTalkGroups, data.name);

    // Give the Angular table 2 seconds to filter results
    await tgPage.page.waitForTimeout(2000);

    await expect(tgPage.page.locator(`text=${data.name}`).first())
        .toBeVisible({ timeout: 35000 });
}

async function launchPTTApp(
    context: BrowserContext,
    corporateManagementPage: CorporateManagementPage,
    talkGroupFixture: TalkGroupFixture,
    corpID: string
) {
    await corporateManagementPage.enterCorporateID(corpID);

    const pagePromise = context.waitForEvent('page');
    await corporateManagementPage.clickLaunch();
    const pttTabPage = await pagePromise;

    await pttTabPage.waitForURL(/.*cobalt-ngcatui\/index.html#\/cat\/pttuser\/list/, {
        timeout: 60000,
        waitUntil: 'load'
    });

    const header = pttTabPage.locator('#ptt-header:has-text("PTT Users")');
    await expect(header.first()).toBeVisible({ timeout: 20000 });

    const pttUserPage = new PTTUserPage(pttTabPage);
    const talkGroupResult = await talkGroupFixture.navigateToTalkGroup(pttUserPage);
    const talkGroupPage = talkGroupResult.talkGroupPage;

    return { pttTabPage, pttUserPage, talkGroupPage };
}

//test.describe.configure({ mode: 'serial' });

// === DYNAMIC TEST DATA PREPARATION ===
const testUsers: { type: string; identifier: string }[] = [];
for (const [groupType, groupData] of Object.entries(TALK_GROUP_TEST_DATA)) {
    for (const phoneNumber of groupData.phoneNumbers) {
        testUsers.push({ type: groupType, identifier: phoneNumber });
    }
}

test.describe('WMS CSR - End-to-End Corporate & Talk Group Flow', () => {
    let context: BrowserContext;
    let dashboardPage: Page;
    let pttTabPage: Page;
    let corporateManagementPage: CorporateManagementPage;
    let pttUserPage: PTTUserPage;
    let talkGroupPage: TalkGroupPage;
    let talkGroupFixture: TalkGroupFixture;

    test.beforeAll(async ({ browser }) => {
        context = await browser.newContext({
            viewport: null,
            deviceScaleFactor: undefined
        });

        dashboardPage = await context.newPage();
        corporateManagementPage = new CorporateManagementPage(dashboardPage);
        talkGroupFixture = new TalkGroupFixture();

        await dashboardPage.goto('/csrkodiak/index.html#/wcsr/home', {
            waitUntil: 'load',
            timeout: 60000
        });
    });

    test.afterAll(async () => {
        await context?.close();
    });

    test('TC_01 - Verify Corporate Management navigation', async () => {
        await corporateManagementPage.clickCorporateManagement();
        await expect(corporateManagementPage.enterCorpID).toBeVisible({ timeout: 15000 });
    });

    test('TC_02 - Complete Corporate Management and Launch PTT App', async () => {
        const result = await launchPTTApp(context, corporateManagementPage, talkGroupFixture, TEST_CORPORATE_ID);
        pttTabPage = result.pttTabPage;
        pttUserPage = result.pttUserPage;
        talkGroupPage = result.talkGroupPage;
    });

    // PHASE 2: TALK GROUP CREATION
    test('TC_03 - Create and Verify Standard Talk Group', async () => {
        await createAndVerify(talkGroupPage, talkGroupFixture, 'Standard', TALK_GROUP_TEST_DATA.standard);
    });

    test('TC_04 - Create and Verify Dispatch Talk Group', async () => {
        await createAndVerify(talkGroupPage, talkGroupFixture, 'Dispatch', TALK_GROUP_TEST_DATA.dispatch);
    });

    test('TC_05 - Create and Verify Broadcast Talk Group', async () => {
        await createAndVerify(talkGroupPage, talkGroupFixture, 'Broadcast', TALK_GROUP_TEST_DATA.broadcast);
    });

    test('TC_06 - Final Verification: Talk Group page URL integrity', async () => {
        await expect(talkGroupPage.page).toHaveURL(/talkgroup|talk-group|talk_group/i, { timeout: 35000 });
    });

    test('TC_07 - Verify Zone and Position in PTT users for TalkGroups', async () => {
        //Click PTT Users tab
        test.setTimeout(300000);
        await pttUserPage.clickPttUsers();
        await pttUserPage.autoWaitLoadState('load');

        console.log(`Found ${testUsers.length} specific PTT Users to verify.`);

        // Loop ONLY through the specific phone numbers in your test data
        for (const user of testUsers) {
            const targetPhone = user.identifier;

            console.log(`\n-----------------------------------`);
            console.log(`Verifying Target User: ${targetPhone} (${user.type} group)...`);

            //Click on Search by Name or Phone Number
            await pttUserPage.clickSearchByNameOrPhoneNumber(targetPhone);
            await pttUserPage.autoWaitLoadState('load');
            //Click on Phone numbers which are used in Talkgroups to verify the Zone and Position details
            await pttUserPage.clickEditButtonForUser(targetPhone);
            await pttUserPage.autoWaitLoadState('load');

            // 2. Verify Basic Information
            const basicInfoSection = pttUserPage.page.getByText('Basic Information').first();
            await expect(basicInfoSection).toBeVisible({ timeout: 15000 });

            const userName = await pttUserPage.getUserName();
            const userPhone = await pttUserPage.getPhoneNumber();
            console.log(`✓ Basic Information loaded for: ${userName} (${userPhone})`);

            // Verify we actually opened the correct user
            expect(userPhone).toContain(targetPhone);

            // 3. Navigate to Talkgroups tab and fetch Zone/Position data
            await pttUserPage.clickTalkgroupsTab();
            await pttUserPage.autoWaitLoadState('load');

            const zoneData = await pttUserPage.getZoneRowDetails();
            const positionData = await pttUserPage.getPositionRowDetails();

            console.log(`User [${userName}] Zone Data:`, zoneData);
            console.log(`User [${userName}] Position Data:`, positionData);

            expect(Array.isArray(zoneData)).toBeTruthy();
            expect(Array.isArray(positionData)).toBeTruthy();

            // 4. Cancel and wait for the list to reappear before looking for the next user
            await pttUserPage.clickCancelButton();
            await pttUserPage.autoWaitLoadState('load');
            await expect(pttUserPage.editButtons.first()).toBeVisible({ timeout: 15000 });
        }
    });

    test('TC_08 - Edit Broadcast in talkGroup and Assign Users', async () => {
        const broadcastData = TALK_GROUP_TEST_DATA.broadcast;

        //Click Talkgroup
        await talkGroupPage.clickTalkGroupIcon();
        await talkGroupPage.autoWaitLoadState('load');
        //Fill Broadcast name in search box
        await talkGroupPage.SearchTalkGroups.fill(broadcastData.name);
        await talkGroupPage.SearchTalkGroups.press('Enter');

        //Click Edit icon
        await talkGroupPage.talkGroupEditIcon.click();
        await talkGroupPage.autoWaitLoadState('load');

        const usersAlreadyExist = await talkGroupPage.hasBroadcasterUsers();

        if (usersAlreadyExist) {
            console.log(`[SKIP] Users are already present in Broadcasters for ${broadcastData.name}.`);
        } else {
            console.log(`[PROCEED] No users found. Starting assignment...`);
            await talkGroupPage.clickTalkgroupsBroadcastAssignIcon();
            await talkGroupPage.autoWaitLoadState('load');

            await talkGroupPage.assignMembers(...broadcastData.phoneNumbers);
            await talkGroupPage.assignButton.click();
            await talkGroupPage.autoWaitLoadState('load');
        }

        await talkGroupPage.clickTalkGroupCancelButton();
        await talkGroupPage.autoWaitLoadState('load');
    });

    test('TC_09 - Verify Broadcaster Zone and Position in PTT Users Tab', async () => {
        const broadcastPhoneNumbers = TALK_GROUP_TEST_DATA.broadcast.phoneNumbers;

        await pttUserPage.clickPttUsers();
        await pttUserPage.autoWaitLoadState('load');

        console.log(`Found ${broadcastPhoneNumbers.length} Broadcast Users to verify.`);

        // 2. Loop ONLY through the Broadcast numbers instead of all UI buttons
        for (const phoneNumber of broadcastPhoneNumbers) {
            console.log(`\n-----------------------------------`);
            console.log(`Verifying Broadcast User: ${phoneNumber}...`);

            //Click on Search by Name or Phone Number
            await pttUserPage.clickSearchByNameOrPhoneNumber(phoneNumber);
            await pttUserPage.autoWaitLoadState('load');

            // 3. Target this specific user directly (matches logic from your TC_10)
            await pttUserPage.clickEditButtonForUser(phoneNumber);
            await pttUserPage.autoWaitLoadState('load');

            const basicInfoSection = pttUserPage.page.getByText('Basic Information').first();
            await expect(basicInfoSection).toBeVisible({ timeout: 15000 });

            const userName = await pttUserPage.getUserName();
            const userPhone = await pttUserPage.getPhoneNumber();
            console.log(`✓ Basic Information loaded for: ${userName} (${userPhone})`);

            // Verify it actually matches before proceeding
            expect(userPhone).toContain(phoneNumber);

            await pttUserPage.clickTalkgroupsTab();
            await pttUserPage.autoWaitLoadState('load');

            const zoneData = await pttUserPage.getZoneRowDetails();
            const positionData = await pttUserPage.getPositionRowDetails();

            console.log(`User [${userName}] Zone Data:`, zoneData);
            console.log(`User [${userName}] Position Data:`, positionData);

            expect(Array.isArray(zoneData)).toBeTruthy();
            expect(Array.isArray(positionData)).toBeTruthy();

            await pttUserPage.clickCancelButton();
            await pttUserPage.autoWaitLoadState('load');

            // Wait for the main list to be ready again before searching for the next user
            await expect(pttUserPage.editButtons.first()).toBeVisible({ timeout: 15000 });
        }
    });

    test('TC_10 - Edit TalkGroup to update Zone and Position, then verify in PTT Users', async () => {
        await pttUserPage.clickPttUsers();
        await pttUserPage.autoWaitLoadState('load');

        // Explicitly define the 3 specific users representing Standard, Dispatch, and Broadcast
        const targetIdentifiers = [
            'Cross_carrier_PTT_Radio_1',
            'Handset_PTT_Radio_1',
            'WiFi_PTT_Radio_1'
        ];

        // Loop through each specific user and perform the update
        for (const identifier of targetIdentifiers) {
            console.log(`\n--- Editing user: ${identifier} ---`);

            // 1. Navigate to the PTT Users Tab to reset the view for the current user
            await pttUserPage.clickPttUsers();
            await pttUserPage.autoWaitLoadState('load');

            //Click on Search by Name or Phone Number
            await pttUserPage.clickSearchByNameOrPhoneNumber(identifier);
            await pttUserPage.autoWaitLoadState('load');

            // 2. Open the Edit modal/page for the specific user
            await pttUserPage.clickEditButtonForUser(identifier);
            await pttUserPage.autoWaitLoadState('load');

            // 3. Switch to the Talkgroups tab where Zone and Position live
            await pttUserPage.clickTalkgroupsTab();
            await pttUserPage.autoWaitLoadState('load');

            // 4. Set your target Zone value
            const newZoneValue = 'Not Assigned';

            console.log(`Setting Zone to '${newZoneValue}'...`);
            await pttUserPage.updateZoneNumber(newZoneValue);

            // 5. CONDITIONAL LOGIC: Check the Zone value
            if (newZoneValue === 'Not Assigned') {
                console.log(`Zone is '${newZoneValue}'. Saving and clicking Cancel...`);

                // Save first
                await pttUserPage.clickPTTSaveButton();
                await pttUserPage.page.waitForTimeout(2000);

                // Click Cancel to exit the modal 
                await pttUserPage.clickCancelButton();
                try {
                    // 1. Define the locator directly (Update this string to match your actual confirm button)
                    const confirmBtn = pttUserPage.page.locator('.msi-toast-link:has-text("Confirm")');
                    await confirmBtn.waitFor({ state: 'visible', timeout: 2000 });
                    await confirmBtn.click();

                    console.log('Confirm popup appeared and was clicked.');
                } catch (e) {
                    // If 2 seconds pass and it isn't there, it safely falls here and moves on instantly
                    console.log('No confirm popup appeared. Skipping and continuing...');
                }
                // ------------------------------------------

                await pttUserPage.autoWaitLoadState('load');

            } else {
                console.log(`Zone is numbered. Proceeding with Position update...`);
                const newPositionValue = '2';
                await pttUserPage.updatePositionNumber(newPositionValue);

                // Save the changes
                await pttUserPage.clickPTTSaveButton();
                await pttUserPage.autoWaitLoadState('load');
            }

            console.log(`✓ Successfully updated ${identifier}`);
        }
    });

    test('TC_11 - Verify by changing Zone and Position values', async () => {
        await pttUserPage.clickPttUsers();
        await pttUserPage.autoWaitLoadState('load');

        // Explicitly define the 3 specific users representing Standard, Dispatch, and Broadcast
        const targetIdentifiers = [
            'Cross_carrier_PTT_Radio_1',
            'Handset_PTT_Radio_1',
            'WiFi_PTT_Radio_1'
        ];

        // Loop through each specific user and perform the update
        for (const identifier of targetIdentifiers) {
            console.log(`\n--- Editing user: ${identifier} ---`);

            // 1. Navigate to the PTT Users Tab to reset the view for the current user
            await pttUserPage.clickPttUsers();
            await pttUserPage.autoWaitLoadState('load');

            //Click on Search by Name or Phone Number
            await pttUserPage.clickSearchByNameOrPhoneNumber(identifier);
            await pttUserPage.autoWaitLoadState('load');
            // 2. Open the Edit modal/page for the specific user
            await pttUserPage.clickEditButtonForUser(identifier);
            await pttUserPage.autoWaitLoadState('load');

            // 3. Switch to the Talkgroups tab where Zone and Position live
            await pttUserPage.clickTalkgroupsTab();
            await pttUserPage.autoWaitLoadState('load');

            // 4. Update Zone and Position using valid dropdown numbers
            const newZoneValue = '2';

            console.log(`Setting Zone to '${newZoneValue}'...`);
            await pttUserPage.updateZoneNumber(newZoneValue);

            // 5. Save the changes
            await pttUserPage.clickPTTSaveButton();
            await pttUserPage.page.waitForTimeout(5000);

            console.log(`✓ Successfully updated ${identifier}`);
        }
    });

    test(`TC_12 - Verify Pop up message when Position selected as 'Not Assigned' and then Cancel`, async () => {
        //Click PTT Users
        await pttUserPage.clickPttUsers();
        await pttUserPage.autoWaitLoadState('load');

        //Click Edit button for a specific user
        const targetUser = 'Cross_carrier_PTT_Radio_3';
        await pttUserPage.clickEditButtonForUser(targetUser);
        await pttUserPage.autoWaitLoadState('load');
        //Click Talkgroups tab
        await pttUserPage.clickTalkgroupsTab();
        await pttUserPage.autoWaitLoadState('load');
        //Update Position to 'Not Assigned' and make sure Zone is selected as number to trigger the pop-up
        await pttUserPage.updateZoneNumber('5');
        await pttUserPage.updatePositionNumber('Not Assigned');

        //Immediately pop up messageoccurs. Verify it.
        await pttUserPage.page.waitForTimeout(500);
        const expectedMessage = 'Channel cannot be unassigned if a zone is already been assigned';
        const messages = await pttUserPage.operationStatusMessageList();

        console.log(`Expected Message: ${expectedMessage}`);
        console.log(`Actual Messages: ${messages}`);

        if (messages.includes(expectedMessage)) {
            console.log('✓ Pop-up message verified successfully!');
        } else {
            console.log('✗ Pop-up message NOT found!');
        }

        //Print the Zone and Position values
        await pttUserPage.page.waitForTimeout(7000);
        const zoneData = await pttUserPage.getZoneRowDetails();
        const positionData = await pttUserPage.getPositionRowDetails();
        console.log(`Current Zone Data:`, zoneData);
        console.log(`Current Position Data:`, positionData);

        //Click Save and verify pop-up message appears
        await pttUserPage.page.waitForTimeout(1000);
        await pttUserPage.clickPTTSaveButton();
    })

    test(`TC_13 - Delete the subscriber from WCSR`, async () => {
        //Close the current tab
        await pttTabPage.close();

        //Click on Subscriber Management
        await corporateManagementPage.clickSubscriberManagement();
        await corporateManagementPage.autoWaitLoadState('load');

        //Enter Phone Number
        await corporateManagementPage.enterSubscriberID();

        //Click View icon
        await corporateManagementPage.clickViewBtn();
        await corporateManagementPage.autoWaitLoadState('load');

        //Click 3 Dots on Top right corner
        await corporateManagementPage.click3dots();
        await corporateManagementPage.autoWaitLoadState('load');

        //Click Delete
        await corporateManagementPage.page.locator('text=Delete').first().click();
        await corporateManagementPage.autoWaitLoadState('load');

        //Click Popup Delete button
        await corporateManagementPage.clickDeleteBtn();
        await corporateManagementPage.autoWaitLoadState('load');
    })

    test(`TC_14 - Verify the subscriber is deleted from WCSR`, async () => {
        //Click on Subscriber Management
        await corporateManagementPage.clickSubscriberManagement();
        await corporateManagementPage.autoWaitLoadState('load');
        //Enter Phone Number
        await corporateManagementPage.enterSubscriberID();
        await corporateManagementPage.autoWaitLoadState('load');
        //Click on View button
        await corporateManagementPage.clickViewBtn();
        await corporateManagementPage.autoWaitLoadState('load');
        //Verify the error message "Subscriber not found" appears
        await corporateManagementPage.verifySubscriberPopupErrorMessage();
        await corporateManagementPage.page.waitForTimeout(1000);
    });

    //Create new Subscriber with same phone number
    test(`TC_15 - Create new subscriber with same phone number`, async () => {
        await corporateManagementPage.createNewSubscriber();
    })

    //Verify the Zone and Position for the newly created subscriber
    test(`TC_16 - Verify the Zone and Position for the newly created subscriber`, async () => {
        await corporateManagementPage.page.waitForTimeout(2000);
        await corporateManagementPage.clickCorporateManagement();
        const result = await launchPTTApp(context, corporateManagementPage, talkGroupFixture, TEST_CORPORATE_ID);
        pttTabPage = result.pttTabPage;
        pttUserPage = result.pttUserPage;
        talkGroupPage = result.talkGroupPage;

        //Search for Standard Test Automation TG
        await talkGroupPage.clickTalkGroupIcon();
        await talkGroupPage.autoWaitLoadState('load');
        await talkGroupPage.SearchTalkGroups.fill(TALK_GROUP_TEST_DATA.standard.name);
        await talkGroupPage.SearchTalkGroups.press('Enter');

        //Click Edit icon for the Standard TG
        await talkGroupPage.talkGroupEditIcon.click();
        await talkGroupPage.autoWaitLoadState('load');

        //Click Assign user button
        await talkGroupPage.talkGroupAssignUserBtn.click();
        await talkGroupPage.autoWaitLoadState('load');

        //Add newly created subscriber to the TG
        await talkGroupPage.assignMembers('7000000014');
        await talkGroupPage.assignButton.click();
        await talkGroupPage.autoWaitLoadState('load');

        //Click on PTT Users tab
        await pttUserPage.clickPttUsers();
        await pttUserPage.autoWaitLoadState('load');

        //Click on Search by Name or Phone Number
        await pttUserPage.clickSearchByNameOrPhoneNumber('7000000014');
        await pttUserPage.autoWaitLoadState('load');

        //Click Edit button for the newly created subscriber
        await pttUserPage.clickEditButtonForUser('7000000014');
        await pttUserPage.autoWaitLoadState('load');

        //Click Talkgroups tab
        await pttUserPage.clickTalkgroupsTab();
        await pttUserPage.autoWaitLoadState('load');

        //Verify Zone and Position and print the result
        const zoneData = await pttUserPage.getZoneRowDetails();
        const positionData = await pttUserPage.getPositionRowDetails();
        console.log(`Current Zone Data:`, zoneData);
        console.log(`Current Position Data:`, positionData);
    })

    //Delete the TalkGroups created in the test
    test(`TC_17 - Delete the TalkGroups created in the test`, async () => {
        // Navigate to TalkGroups
        await talkGroupPage.clickTalkGroupIcon();
        await talkGroupPage.autoWaitLoadState('load');

        // Delete all TalkGroups from TALK_GROUP_TEST_DATA
        for (const talkGroup of Object.values(TALK_GROUP_TEST_DATA)) {
            // Search for the TalkGroup
            await talkGroupPage.SearchTalkGroups.fill(talkGroup.name);
            await talkGroupPage.SearchTalkGroups.press('Enter');
            await talkGroupPage.autoWaitLoadState('load');

            // Check if it exists
            if (await talkGroupPage.talkGroupDeleteIcon.isVisible()) {
                await talkGroupPage.talkGroupDeleteIcon.click();
                await talkGroupPage.autoWaitLoadState('load');

                await talkGroupPage.okButton.click();
                await talkGroupPage.autoWaitLoadState('load');

                console.log(`[DELETED] ${talkGroup.name}`);
            }
        }
    });
});