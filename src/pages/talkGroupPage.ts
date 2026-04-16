import { Page, expect } from '@playwright/test';

// Global step delay configuration (in milliseconds)
const STEP_DELAY = 1000;

export class TalkGroupPage {
    // TypeScript shortcut: this automatically defines and assigns 'this.page'
    constructor(public readonly page: Page) { }

    // Helper method to add consistent delay between steps
    async stepDelay(): Promise<void> {
        await this.page.waitForTimeout(STEP_DELAY);
    }

    // Auto-delay wrappers for common actions
    async autoClick(locator: any): Promise<void> {
        await locator.click();
        await this.stepDelay();
    }

    async autoFill(locator: any, text: string): Promise<void> {
        await locator.fill(text);
        await this.stepDelay();
    }

    async autoWaitLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'networkidle'): Promise<void> {
        await this.page.waitForLoadState(state);
        await this.stepDelay();
    }

    async clickTalkGroupIcon() {
        // Locator and action merged into a single line
        await this.page.locator('#menu-44-TalkGroups').click();
    }

    async isOnTalkGroupPage(): Promise<boolean> {
        const url = this.page.url();
        return url.includes('talkgroup') || url.includes('talk-group');
    }

    async DeleteTalkGroup() {
        return this.page.locator('svg-icon.delete_action_icon').click();
    }

    // ==========================================
    // NEW LOGIC: Check if Talkgroup Exists
    // ==========================================
    async doesTalkGroupExist(tgName: string): Promise<boolean> {
        // 1. Wait for the page to stabilize
        await this.autoWaitLoadState('networkidle');

        // 2. Check if the Search input is actually enabled
        const isSearchPossible = await this.SearchTalkGroups.isEnabled();

        if (!isSearchPossible) {
            console.log(`Search is disabled (likely empty list). Proceeding to creation.`);
            return false;
        }

        // 3. If enabled, perform the search
        await this.SearchTalkGroups.clear();
        await this.SearchTalkGroups.fill(tgName);

        // Give the UI a moment to filter the table
        await this.page.waitForTimeout(1000);

        try {
            // 4. Check if the name appears in the results table
            await this.page.getByRole('cell', { name: tgName, exact: true })
                .waitFor({ state: 'visible', timeout: 3000 });

            console.log(`Group "${tgName}" found in the list.`);
            return true;
        } catch {
            console.log(`Group "${tgName}" not found after search.`);
            return false;
        }
    }

    async createTalkGroup() {
        await this.page.locator('#tlkgrp-create').click();
    }

    async clickStandardIcon() {
        return this.page.locator('div[class="msi-radio-button-icon-wrapper"]').first().click();
    }

    async clickDispatchIcon() {
        return this.page.locator('div[class="msi-radio-button-icon-wrapper"]').nth(1).click();
    }

    async clickBroadcastIcon() {
        return this.page.locator('div[class="msi-radio-button-icon-wrapper"]').nth(2).click();
    }

    async clickCreateButton() {
        return this.page.locator('#tlkgrp-create-btn').click();
    }

    async clickTalkGroupCancelButton() {
        return this.page.locator('#tlkgrp-cancel').click();
    }

    async takeScreenshot(name: string) {
        await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
    }

    get talkGroupName() {
        return this.page.locator('#tlkgrp-name');
    }

    get groupProfileList() {
        return this.page.locator('text=Select Group Profile').first();
    }

    get avatarDropdown() {
        return this.page.locator('text=Default').first();
    }

    get operationStatusMessageList() {
        return this.page.locator('text=None').first();
    }

    get standardRadioButton() {
        return this.page.locator('text=Standard').first();
    }

    get mcxGroupCheckbox() {
        return this.page.locator('label').filter({ hasText: /MCX Group/ }).locator('input');
    }

    get interopGroupCheckbox() {
        return this.page.locator('label').filter({ hasText: /Interop Group/ }).locator('input');
    }

    get preConfiguredGroupCheckbox() {
        return this.page.locator('label').filter({ hasText: /Pre Configured Group/ }).locator('input');
    }

    get groupSharingCheckbox() {
        return this.page.locator('label').filter({ hasText: /Group Sharing/ }).locator('input');
    }

    get basicInformationSection() {
        return this.page.locator('text=Basic Information').or(this.page.getByText('Basic Information'));
    }

    get talkgroupTypeSection() {
        return this.page.locator('text=Talkgroup Type').or(this.page.getByText('Talkgroup Type'));
    }

    get talkGroupNameLabel() {
        return this.page.locator('text=Talkgroup Name').first();
    }

    get groupProfileListLabel() {
        return this.page.locator('text=Group Profile List').first();
    }

    get avatarLabel() {
        return this.page.locator('text=Avatar').first();
    }

    get operationStatusMessageListLabel() {
        return this.page.locator('text=Operation Status Message List').first();
    }

    get talkGroupAssignUserBtn() {
        return this.page.locator('#assignusers-btn');
    }

    // Cleaned up the commented-out syntax here
    async assignMembers(...phoneNumbers: string[]) {
        const searchBox = this.page.locator('#assign-user-sets')
        //|| this.page.locator('[id="tlkgrp-broad-assign"]');

        // Loop through each number provided
        for (const number of phoneNumbers) {
            await searchBox.fill(number);
            await this.page.waitForLoadState('networkidle');

            await this.crossCarrierCheckbox(number).click();
            await this.page.waitForLoadState('networkidle');
        }
    }

    crossCarrierCheckbox(phoneNumber: string) {
        return this.page.getByRole('row', { name: phoneNumber })
            .locator('label.msi-checkbox-label');
    }

    get assignButton() {
        return this.page.locator('#assign-btn');
    }

    get talkGroupSaveBtn() {
        return this.page.locator('button[id="tlkgrp-save"]:has-text("Save")');
    }

    get okButton() {
        return this.page.locator('button[class="msi-btn"]:has-text("OK")');
    }

    get clickTalkGroupUseroptions() {
        return this.page.locator('button[class="msi-btn msi-btn-secondary"]:has-text("Users")');
    }

    get talkGroupDeleteIcon() {
        return this.page.locator('svg-icon[class="action-icon delete_action_icon"]');
    }

    get SearchTalkGroups() {
        return this.page.locator('input[placeholder="Search Talkgroups"]');
    }

    get talkGroupListClearIcon() {
        return this.page.locator('#talkgroups-list-clear-icon');
    }

    get talkGroupEditIcon() {
        return this.page.locator('button[class="transparent_button ng-star-inserted"]').nth(1);
    }

    async clickHeaderCheckbox() {
        const checkbox = this.page.locator('#row_1 msi-icon.msi-checkbox-icon')
        const isEnabled = await checkbox.isEnabled();
        if (isEnabled) {
            await checkbox.waitFor({ state: 'visible' });
            await checkbox.click();
            await this.clickDeleteIcon();
        }
        else {
            // 3. If disabled, just log it and move on
            console.log("Checkbox disabled: no users to clear.");
        }
    }

    async clickDeleteIcon() {
        return this.page.locator('button[id="delete-btn"]').click();
    }

    async clickBroadcastersTab() {
        return this.page.locator('.msi-btn.msi-btn-primary:has-text("Broadcasters")').click();
    }

    async clickTalkgroupsBroadcastAssignIcon() {
        return this.page.locator('#tlkgrp-broad-assign').click();
    }

    async hasBroadcasterUsers(): Promise<boolean> {
        // Navigate to the tab first to see the data
        await this.clickBroadcastersTab();
        await this.autoWaitLoadState('networkidle');

        const userCount = await this.page.locator('tbody tr').count();

        return userCount > 0;
    }

    async clickEditButtonForUser(identifier: string) {
        // 1. Filter rows by checking if they contain the identifier text anywhere inside them.
        const row = this.page.locator('tr').filter({ hasText: identifier });

        // Optional but good for slow-rendering Angular tables
        await row.waitFor({ state: 'visible', timeout: 5000 });

        // 2. Use a standard CSS class selector (dot notation) to avoid strict string matching.
        await row.locator('button.transparent_button').nth(1).click();
    }
}