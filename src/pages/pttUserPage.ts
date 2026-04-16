import { Page, expect } from '@playwright/test';

// Global step delay configuration (in milliseconds)
const STEP_DELAY = 1000;

export class PTTUserPage {
    constructor(public readonly page: Page) { }

    // ==========================================
    // HELPER METHODS (Auto-Waits & Delays)
    // ==========================================
    async stepDelay(): Promise<void> {
        await this.page.waitForTimeout(STEP_DELAY);
    }

    async autoClick(locator: any): Promise<void> {
        await locator.click();
        await this.stepDelay();
    }

    async autoWaitLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'networkidle'): Promise<void> {
        await this.page.waitForLoadState(state);
        
    }

    // ==========================================
    // LOCATORS & ACTIONS
    // ==========================================
    get pttUsersText() {
        return this.page.locator('h3[id="ptt-header"]');
    }

    get addUserBtn() {
        return this.page.locator('button:has(i), .action-button').first();
    }

    async clickPttUsers() {
        await this.autoClick(this.page.locator('#menu-44-PTTUsers'));
    }

    // Gets the main locator for all edit buttons using Parent -> Child relationship
    get editButtons() {
        return this.page.locator('#ptt-listedt .action-icon');
    }

    // Clicks the edit button for a specific user by their identifier (name or phone number)
    async clickEditButtonForUser(userIdentifier: string) {
        //const userRow = this.page.locator('tr, [role="row"]').filter({ hasText: userIdentifier }).first();
        const editButton = this.page.locator('#ptt-listedt .action-icon').first();
        await this.autoClick(editButton);
    }

    // Clicks the Talkgroups tab inside the user profile
    async clickTalkgroupsTab() {
        const tab = this.page.locator('#msi-tab-1', { hasText: 'Talkgroups' });
        await this.autoClick(tab);
    }

    // Extracts and cleans the text from the Zone rows
    async getZoneRowDetails(): Promise<string[]> {
        const rows = this.page.locator('.cdk-drag-handle.drag-grid');
        const rawTexts = await rows.allInnerTexts();
        // Cleans up extra line breaks/spaces into a single readable string per row
        return rawTexts.map(text => text.replace(/\s+/g, ' ').trim());
    }

    // Extracts and cleans the text from the Position rows
    async getPositionRowDetails(): Promise<string[]> {
        const rows = this.page.locator('div[class="visible-row"]');
        const rawTexts = await rows.allInnerTexts();
        return rawTexts.map(text => text.replace(/\s+/g, ' ').trim());
    }

    // Generic cancel button to return to the list page
    async clickCancelButton() {
        const cancelBtn = this.page.getByRole('button', { name: 'Cancel' }).or(this.page.locator('#cancel-btn'));
        await this.autoClick(cancelBtn);
    }

    // Extracts the Name from the Basic Information section
    async getUserName(): Promise<string> {
        const nameLocator = this.page.getByLabel('Name', { exact: true }).or(this.page.locator('input[id="ptt-name-edit"]'));

        try {
            return await nameLocator.inputValue();
        } catch {
            return await nameLocator.innerText();
        }
    }

    async getPhoneNumber(): Promise<string> {
        // Added .first() to prevent Strict Mode violations if multiple text boxes exist
        const locator1 = this.page.locator('div.msi-input.msi-text-box').first();
        const locator2 = this.page.locator('div#ptt-phone').first();
        const genericInput = this.page.locator('input[name="phoneNumber"], input#ptt-phone-edit').first();

        // 1. Check if Locator 1 is visible and has text
        if (await locator1.isVisible().catch(() => false)) {
            const text = await locator1.innerText().catch(() => "");
            if (text.trim().length > 0) return text.trim();
        }

        // 2. If Locator 1 failed, check Locator 2
        if (await locator2.isVisible().catch(() => false)) {
            // A 'div' cannot use inputValue(), so we check innerText and textContent
            const text = await locator2.innerText().catch(() => "");
            if (text.trim().length > 0) return text.trim();
            
            const textContent = await locator2.textContent().catch(() => "");
            if (textContent && textContent.trim().length > 0) return textContent.trim();
        }

        // 3. Check generic inputs
        if (await genericInput.isVisible().catch(() => false)) {
            const value = await genericInput.inputValue().catch(() => "");
            if (value.trim().length > 0) return value.trim();
        }

        return "Number Not Found";
    }

    async clickPTTSaveButton() {
        return this.page.locator('#ptt-savedetails').click();
    }

    // Update zone number
    async updateZoneNumber(zoneValue: string): Promise<void> {
        await this.page.locator('#tlk-zone-pos').first().click();
        await this.page.waitForTimeout(500);
        await this.page.locator('.cdk-overlay-pane msi-select-option')
            .filter({ hasText: new RegExp(`^${zoneValue}$`, 'i') }).first().click();
    }

    // Update position number
    async updatePositionNumber(positionValue: string): Promise<void> {
        // 1. Click the second dropdown
        await this.page.locator('#tlk-zone-pos').nth(1).click();
        
        // 2. Wait exactly 500ms for Angular's animation
        await this.page.waitForTimeout(500);
        
        // 3. Find the exact match and click it
        await this.page.locator('.cdk-overlay-pane msi-select-option')
            .filter({ hasText: new RegExp(`^${positionValue}$`, 'i') }).first().click();
    }

    async operationStatusMessageList(): Promise<string[]> {
        const messages = this.page.locator('.msi-toast-message.ng-tns-c799887770-0.ng-star-inserted');
        return await messages.allInnerTexts();
    }

    async clickTalkGroupConfirmBtn() {
        return this.page.locator('.msi-toast-link:has-text("Confirm")');
    }

    async clickSearchByNameOrPhoneNumber(userIdentifier: string) {
        const searchInput = this.page.locator('input[placeholder="Search by Name or Phone Number"]').first();
        await searchInput.waitFor({ state: 'visible', timeout: 10000 });

        // 3. Click into it and clear any existing text (highly recommended for Angular search bars)
        await searchInput.click();
        await searchInput.clear();
        await searchInput.fill(userIdentifier);
        await searchInput.press('Enter');
    }
}