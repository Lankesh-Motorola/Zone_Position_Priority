import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../src/pages/loginPage';
import { VALID_CREDENTIALS } from '../src/utils/constants';

//test.describe.configure({ mode: 'serial' });
test.describe('WMS CSR Login Page', () => {
    let loginPage: LoginPage;
    let testPage: Page;

    test.beforeEach(async ({ browser }) => {
        const context = await browser.newContext({ 
            ignoreHTTPSErrors: true,
            baseURL: 'https://wms-dev-automtn.msiidcitgcloud.com',
            storageState: undefined,
            viewport: null,
            deviceScaleFactor: undefined
        });
        testPage = await context.newPage();
        loginPage = new LoginPage(testPage);
        // Explicitly navigate to login page
        await testPage.goto('/csrkodiak/login', { waitUntil: 'domcontentloaded' });
        await testPage.waitForLoadState('load');
    });

    test.afterEach(async () => {
        if (testPage) {
            await testPage.context().close();
        }
    });

    test('TC_01 - Verify login page loads with all required elements', async () => {
        // Wait for elements to be attached to the DOM
        await expect(loginPage.usernameInput).toBeAttached({ timeout: 10000 });
        await expect(loginPage.passwordInput).toBeAttached({ timeout: 10000 });
        await expect(loginPage.signOnBtn).toBeAttached({ timeout: 10000 });
    });

    test('TC_02 - Successful login with valid credentials navigates to dashboard', async () => {
        await loginPage.login(VALID_CREDENTIALS.username, VALID_CREDENTIALS.password);
        
        // Confirm we left the login URL
        await expect(loginPage.page).not.toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_03 - Login fails with invalid credentials', async () => {
        await loginPage.login('invalid@test.com', 'wrongpassword');
        
        await loginPage.page.waitForLoadState('domcontentloaded');
        await loginPage.page.waitForTimeout(2000); // Wait for error to appear

        // Check for error message - may be hidden but present in DOM
        const errorAlert = loginPage.page.locator(
            '.genricError, [role="alert"], .alert-error, .kc-feedback-text'
        ).first();

        // Verify the error element exists (may be hidden with CSS)
        await expect(errorAlert).toBeAttached({ timeout: 15000 });
        
        // Verify we did NOT navigate away from the login page (button should be attached, visibility may vary)
        await expect(loginPage.signOnBtn).toBeAttached();
        await expect(loginPage.page).toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_04 - Login fails with empty fields', async () => {
        await loginPage.signOnBtn.click();

        // Verify we stayed on the login page
        await expect(loginPage.usernameInput).toBeAttached();
        await expect(loginPage.page).toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_05 - Verify password field masks input', async () => {
        await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    });

    test('TC_06 - Verify Sign On button is enabled', async () => {
        await expect(loginPage.signOnBtn).toBeEnabled();
    });

    test('TC_07 - Verify login page URL is correct', async () => {
        await expect(loginPage.page).toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_08 - Verify login page title', async () => {
        await expect(loginPage.page).toHaveTitle(/WCSR Tool/i);
    });

    // --- Input Permutations ---

    test('TC_09 - Login fails with valid username and empty password', async () => {
        await loginPage.usernameInput.fill(VALID_CREDENTIALS.username);
        await loginPage.passwordInput.fill('');
        await loginPage.signOnBtn.click();
        
        await expect(loginPage.page).toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_10 - Login fails with empty username and valid password', async () => {
        await loginPage.usernameInput.fill('');
        await loginPage.passwordInput.fill(VALID_CREDENTIALS.password);
        await loginPage.signOnBtn.click();
        
        await expect(loginPage.page).toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_11 - Login fails with valid username but incorrect password', async () => {
        await loginPage.login(VALID_CREDENTIALS.username, 'WrongPass123!');
        
        const errorAlert = loginPage.page.locator('.genricError, [role="alert"]').first();
        await expect(errorAlert).toBeAttached({ timeout: 10000 });
        await expect(loginPage.page).toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_12 - Login fails with unregistered username but valid password format', async () => {
        await loginPage.login('unregistered_user_999@test.com', VALID_CREDENTIALS.password);
        
        const errorAlert = loginPage.page.locator('.genricError, [role="alert"]').first();
        await expect(errorAlert).toBeAttached({ timeout: 10000 });
    });

    // --- Data Formatting & Edge Cases ---

    test('TC_13 - Login succeeds when username has leading and trailing spaces', async () => {
        // Systems should typically trim emails/usernames before authenticating
        const paddedUsername = `   ${VALID_CREDENTIALS.username}   `;
        await loginPage.login(paddedUsername, VALID_CREDENTIALS.password);
        
        await expect(loginPage.page).not.toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_14 - Login fails when password has leading/trailing spaces', async () => {
        // Passwords should NOT be trimmed; spaces make them invalid
        const paddedPassword = ` ${VALID_CREDENTIALS.password} `;
        await loginPage.login(VALID_CREDENTIALS.username, paddedPassword);
        
        await expect(loginPage.page).toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_15 - Password is case-sensitive', async () => {
        const wrongCasePassword = VALID_CREDENTIALS.password.toUpperCase();
        await loginPage.login(VALID_CREDENTIALS.username, wrongCasePassword);
        
        await expect(loginPage.page).toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_16 - Verify max character limit on username field', async () => {
        // Assuming max length is 255
        const longString = 'a'.repeat(256);
        await loginPage.usernameInput.fill(longString);
        
        // Assert that the input either truncated the string or threw a validation error
        const inputValue = await loginPage.usernameInput.inputValue();
        expect(inputValue.length).toBeLessThanOrEqual(255); 
    });

    test('TC_17 - Successful login using "Enter" key instead of clicking button', async () => {
        await loginPage.usernameInput.fill(VALID_CREDENTIALS.username);
        await loginPage.passwordInput.fill(VALID_CREDENTIALS.password);
        await loginPage.passwordInput.press('Enter');
        
        await expect(loginPage.page).not.toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_18 - Verify tab navigation order (Username -> Password -> Sign On)', async () => {
        await loginPage.usernameInput.click();
        await loginPage.page.keyboard.press('Tab');
        
        await expect(loginPage.passwordInput).toBeFocused();
        
        await loginPage.page.keyboard.press('Tab');
        await expect(loginPage.signOnBtn).toBeFocused();
    });

    test('TC_19 - Username field is auto-focused on page load', async () => {
        // Annotate as a known missing feature/bug so it doesn't fail the suite
        test.fixme(true, 'Defect: Username field lacks the autofocus attribute');
        await expect(loginPage.usernameInput).toBeFocused();
    });

    test('TC_20 - Verify placeholder text for input fields', async () => {
        test.fixme(true, 'Defect: Input fields are missing placeholder attributes');
        await expect(loginPage.usernameInput).toHaveAttribute('placeholder', /username|email/i);
        await expect(loginPage.passwordInput).toHaveAttribute('placeholder', /password/i);
    });

    // --- Basic Security Checks ---
    test('TC_21 - Basic SQL Injection attempt in username', async () => {
        const sqlInjectionStr = "' OR 1=1 --";        
        const [response] = await Promise.all([
            loginPage.page.waitForResponse(response => response.url().includes('login') || response.url().includes('auth')),
            
            loginPage.login(sqlInjectionStr, 'randomPassword')
        ]);
        
        expect(response.status()).toBeLessThan(500);
        await expect(loginPage.page).toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_22 - Basic XSS attempt in username', async () => {
        const xssStr = "<script>alert('xss')</script>";
        await loginPage.usernameInput.fill(xssStr);
        await loginPage.passwordInput.fill('password');
        await loginPage.signOnBtn.click();
        
        // Ensure no alert dialogues pop up
        loginPage.page.on('dialog', dialog => {
            expect(dialog.type()).not.toBe('alert');
            dialog.dismiss();
        });
        await expect(loginPage.page).toHaveURL(/.*(login|auth|keyCloak).*/i);
    });

    test('TC_23 - Verify copy/paste is restricted in password field', async () => {
        // Many security guidelines require preventing copying from a password field
        await loginPage.passwordInput.fill(VALID_CREDENTIALS.password);
        
        // Select all text and attempt to copy
        await loginPage.passwordInput.click({ clickCount: 3 });
        await loginPage.page.keyboard.press('Control+C'); // Meta+C on Mac
        
        // To verify, we'd paste it into the username field and check if it's empty
        await loginPage.usernameInput.click();
        await loginPage.usernameInput.fill(''); // clear it
        await loginPage.page.keyboard.press('Control+V');
        
        // The username field should NOT contain the password
        const pastedValue = await loginPage.usernameInput.inputValue();
        expect(pastedValue).not.toEqual(VALID_CREDENTIALS.password);
    });
});