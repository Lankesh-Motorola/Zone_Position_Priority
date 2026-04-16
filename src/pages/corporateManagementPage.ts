import { Page, Locator } from '@playwright/test';

export class CorporateManagementPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get enterCorpID(): Locator {
    return this.page.locator('input[placeholder="Enter Corporate ID"]');
  }

  get launchBtn(): Locator {
    return this.page.getByRole('button', { name: /launch/i });
  }

  async clickCorporateManagement() {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
    const card = this.page.locator('[class="card-title msi-card-title"]').filter({ hasText: 'Corporate Management' });

    // First, wait for the card to be attached to the DOM
    await card.first().waitFor({ state: 'attached', timeout: 60000 });

    try {
      await card.first().waitFor({ state: 'visible', timeout: 10000 });
    } catch (e) {
      console.log('Card not immediately visible, attempting click anyway');
    }

    // Use scrollIntoViewIfNeeded to ensure it's in view before clicking
    await card.first().scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(500);

    try {
      await card.first().click();
    } catch (e) {
      console.log('First click attempt failed, trying alternative selector');
      // Try alternative click method
      await this.page.locator('text=Corporate Management').first().click({ force: true });
    }

    await this.page.waitForLoadState('domcontentloaded');
  }

  async enterCorporateID(corporateID: string) {
    await this.enterCorpID.fill(corporateID);
  }

  async clickLaunch() {
    await this.launchBtn.click();
  }

  async clickSubscriberManagement() {
    return this.page.locator('.card-title:has-text("Subscriber Management")').click({ force: true });
  }

  async autoWaitLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'networkidle'): Promise<void> {
    await this.page.waitForLoadState(state, { timeout: 60000 });
  }

  async enterSubscriberID() {
    return this.page.locator('input[placeholder="Enter Email, Phone Number or System ID"]').fill('7000000014') ;
  }

  async clickViewBtn() {
    return this.page.locator('button[type="submit"]').first().click();
  }

  async click3dots() {
    return this.page.locator('.msi-dropdown-trigger.msi-dropdown-trigger-closed.ng-star-inserted').nth(1).click();
  } 

  async clickDeleteBtn() {
    return this.page.locator('.msi-btn.deleteBtn').first().click();
  }

  async verifySubscriberPopupErrorMessage() {
    const errorMessageLocator = this.page.getByText('Invalid Subscriber. Subscriber information not found.').first();
    await errorMessageLocator.waitFor({ state: 'visible', timeout: 10000 });
    return await errorMessageLocator.innerText();
  }

  async clickCreateSubscriberBtn() {
    await this.page.locator('.msi-btn:has-text("Create")').first().click();
    // Wait for form to appear after clicking Create
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
  }

  async enterCustomerPhoneNumber() {
    const phoneInput = this.page.locator('input[placeholder="Customer Phone Number"]');
    await phoneInput.waitFor({ state: 'visible', timeout: 15000 });
    await phoneInput.fill('7000000014');
  }

  async enterName() {
    const nameInput = this.page.locator('input[placeholder="Name"]');
    await nameInput.waitFor({ state: 'visible', timeout: 15000 });
    await nameInput.fill('Cross_carrier_PTT_Radio_1');
  }

  async enterCorporateName() {
    const corpNameInput = this.page.locator('input[placeholder="Corporate Name"]');
    await corpNameInput.waitFor({ state: 'visible', timeout: 15000 });
    await corpNameInput.fill('Cross_carrier_PTT_Radio_1');
  }

  async enterAccountID() {
    const accountInput = this.page.locator('input[placeholder="Account ID"]');
    await accountInput.waitFor({ state: 'visible', timeout: 15000 });
    await accountInput.fill('test_auto');
  }

  async clickUserDropdown() {
    const dropdown = this.page.locator('#sub-clienttype:has-text("User")');
    await dropdown.waitFor({ state: 'visible', timeout: 15000 });
    await dropdown.click();
  }

  async selectUserOption() {
    const option = this.page.locator('.msi-select-option-ellipsis:has-text("Cross Carrier PTT Radio")');
    await option.waitFor({ state: 'visible', timeout: 15000 });
    await option.click();
  }

  async clickSaveBtn() {
    const saveBtn = this.page.locator('.msi-btn:has-text("Save")').first();
    await saveBtn.waitFor({ state: 'visible', timeout: 15000 });
    await saveBtn.click();
  }

  //Create new Subscriber in WCSR.
  async createNewSubscriber() {
    //Click on Subscriber Management
    await this.page.waitForTimeout(3000);
    // await this.clickSubscriberManagement();
    // await this.autoWaitLoadState('networkidle');

    //Click on Create Subscriber button
    await this.clickCreateSubscriberBtn();
    await this.autoWaitLoadState('networkidle');

    //Enter Customer Phone Number
    await this.enterCustomerPhoneNumber();
    await this.autoWaitLoadState('networkidle');
    
    //Enter Name
    await this.enterName();
    await this.autoWaitLoadState('networkidle');

    //Enter Corporate Name
    await this.enterCorporateName();
    await this.autoWaitLoadState('networkidle');

    //Enter Account ID
    await this.enterAccountID();
    await this.autoWaitLoadState('networkidle');

    //Click User Dropdown button
    await this.clickUserDropdown();
    await this.autoWaitLoadState('networkidle');

    //Select User Option
    await this.selectUserOption();
    await this.autoWaitLoadState('networkidle');

    //Click on Save button
    await this.clickSaveBtn();
    await this.autoWaitLoadState('networkidle');
  }

  async popupCloseBtn() {
    return this.page.locator('.msi-toast-close-button #ic_remove').click();
  }

  // Parameterized methods for dynamic subscriber testing
  async enterSubscriberIDWithValue(subscriberID: string) {
    const input = this.page.locator('input[placeholder="Enter Email, Phone Number or System ID"]');
    await input.waitFor({ state: 'visible', timeout: 15000 });
    await input.fill(subscriberID);
  }

  async enterCustomerPhoneNumberWithValue(phoneNumber: string) {
    const input = this.page.locator('input[placeholder="Customer Phone Number"]');
    await input.waitFor({ state: 'visible', timeout: 15000 });
    await input.fill(phoneNumber);
  }

  async enterNameWithValue(name: string) {
    const input = this.page.locator('input[placeholder="Name"]');
    await input.waitFor({ state: 'visible', timeout: 15000 });
    await input.fill(name);
  }

  async enterCorporateNameWithValue(corporateName: string) {
    const input = this.page.locator('input[placeholder="Corporate Name"]');
    await input.waitFor({ state: 'visible', timeout: 15000 });
    await input.fill(corporateName);
  }

  async verifyDetailsPageVisible() {
    const detailsLabel = this.page.getByText('Details').first();
    await detailsLabel.waitFor({ state: 'visible', timeout: 10000 });
    return true;
  }

  async clickBackButton() {
    return this.page.locator('[class*="ic_back"]').first().click();
  }

  async isErrorMessageDisplayed() {
    try {
      const errorMessage = this.page.getByText('Invalid Subscriber. Subscriber information not found.').first();
      await errorMessage.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async waitForSubscriberManagement() {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  }

  async createSubscriberWithData(phoneNumber: string, name: string, corporateName: string) {
    // Note: This method assumes Create button has already been clicked
    // Just enter the form details and save

    //Enter Customer Phone Number
    await this.enterCustomerPhoneNumberWithValue(phoneNumber);
    await this.autoWaitLoadState('networkidle');
    
    //Enter Name
    await this.enterNameWithValue(name);
    await this.autoWaitLoadState('networkidle');

    //Enter Corporate Name
    await this.enterCorporateNameWithValue(corporateName);
    await this.autoWaitLoadState('networkidle');

    //Enter Account ID
    await this.enterAccountID();
    await this.autoWaitLoadState('networkidle');

    //Click User Dropdown button
    await this.clickUserDropdown();
    await this.autoWaitLoadState('networkidle');

    //Select User Option
    await this.selectUserOption();
    await this.autoWaitLoadState('networkidle');

    //Click on Save button
    await this.clickSaveBtn();
    await this.autoWaitLoadState('networkidle');
  }
  
}