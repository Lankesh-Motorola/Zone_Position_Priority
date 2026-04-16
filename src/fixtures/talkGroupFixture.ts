import { expect } from '@playwright/test';
import { PTTUserPage } from '../pages/pttUserPage';
import { TalkGroupPage } from '../pages/talkGroupPage';

export type TalkGroupType = 'Standard' | 'Dispatch' | 'Broadcast';

export class TalkGroupFixture {
  
  async navigateToTalkGroup(pttUserPage: PTTUserPage, timeout: number = 45000) {
    const talkGroupPage = new TalkGroupPage(pttUserPage.page);
    await talkGroupPage.clickTalkGroupIcon();
    await expect(talkGroupPage.page).toHaveURL(/talkgroup|talk-group/i, { timeout });
    return { talkGroupPage };
  }

  /**
   * Universal method to create any Talk Group type
   */
  async createTalkGroupByType(
    talkGroupPage: TalkGroupPage, 
    type: TalkGroupType, 
    name: string, 
    phoneNumbers: string[]
  ) {
    console.log(`--- Starting Creation: ${type} Group [${name}] ---`);

    // 1. Initial Navigation to the "Add" screen
    await talkGroupPage.createTalkGroup();

    // 2. Select Icon based on type
    if (type === 'Standard') {
        await talkGroupPage.clickStandardIcon();
    } else if (type === 'Dispatch') {
        await talkGroupPage.clickDispatchIcon();
    } else if (type === 'Broadcast') {
        await talkGroupPage.clickBroadcastIcon();
    }

    await talkGroupPage.clickCreateButton();
    // Wait for the form to stabilize
    await talkGroupPage.page.waitForLoadState('networkidle');

    // 3. Fill Details
    await talkGroupPage.autoFill(talkGroupPage.talkGroupName, name);
    
    // Dispatch and Broadcast usually require expanding user options
    if (type !== 'Standard') {
        await talkGroupPage.clickTalkGroupUseroptions.click();
    }

    // 4. Assign Users
    await talkGroupPage.autoClick(talkGroupPage.talkGroupAssignUserBtn);
    await talkGroupPage.assignMembers(...phoneNumbers);
    await talkGroupPage.autoClick(talkGroupPage.assignButton);
    
    // 5. Save & Handle Confirmation Modal
    await talkGroupPage.autoClick(talkGroupPage.talkGroupSaveBtn);
    
    // Wait for the 'Success' or 'OK' button to appear
    await talkGroupPage.autoWaitLoadState('networkidle');
    await talkGroupPage.autoClick(talkGroupPage.okButton);

    await talkGroupPage.clickTalkGroupIcon(); 
    await talkGroupPage.page.waitForLoadState('load');
    
    console.log(`--- Finished Creation: ${type} Group [${name}] ---`);
  }
}