# Project Files Overview

## Complete Directory Structure

```
AutoZone_Automation/
│
├── 📄 Configuration Files
│   ├── playwright.config.ts         (Playwright configuration - browsers, baseURL, reporters)
│   ├── tsconfig.json               (TypeScript configuration)
│   ├── package.json                (Dependencies and npm scripts)
│   └── .gitignore                  (Git ignore patterns)
│
├── 📋 Documentation Files
│   ├── README.md                   (Complete project documentation)
│   ├── QUICKSTART.md               (Quick start installation guide)
│   ├── TEST_CASE_SUMMARY.md        (Detailed test case summary)
│   ├── .env.example                (Environment variables template)
│   └── PROJECT_FILES.md            (This file)
│
├── 🧪 Test Files (tests/)
│   ├── login.spec.ts               (15 test cases - login functionality)
│   ├── corporateManagement.spec.ts (11 test cases - corporate management flow)
│   └── pttUserFlow.spec.ts         (10 test cases - PTT user page navigation)
│
└── 📦 Source Code (src/)
    │
    ├── 📄 Page Objects (pages/)
    │   ├── loginPage.ts            (LoginPage class - handles login operations)
    │   ├── corporateManagementPage.ts (CorporateManagementPage class)
    │   └── pttUserPage.ts          (PTTUserPage class)
    │
    ├── 🛠️ Utilities (utils/)
    │   ├── constants.ts            (URLs, credentials, test data)
    │   ├── locators.ts             (All page element locators)
    │   └── helpers.ts              (Helper functions and utilities)
    │
    └── 🔧 Fixtures (fixtures/)
        └── loginFixture.ts         (Reusable login fixture)
```

## Detailed File Descriptions

### 🔧 Configuration Files

#### `playwright.config.ts`
- Defines test directory and configuration
- Sets baseURL for all tests
- Configures multiple browsers (Chromium, Firefox, WebKit)
- Configures mobile testing (Pixel 5, iPhone 12)
- Sets up HTML reporter
- Configures retry logic, trace capture, and screenshots

#### `tsconfig.json`
- TypeScript compiler options
- Target: ES2020
- Module: CommonJS
- Strict mode enabled
- Path mapping for imports (@pages/*, @utils/*, @fixtures/*)

#### `package.json`
- Project metadata
- Dependencies: @playwright/test, typescript, @types/node
- Scripts: test, test:ui, test:debug, test:headed, test:login, test:corporate, test:pttuser, test:report

#### `.gitignore`
- Ignores: node_modules/, dist/, .env files, logs, test reports
- Ignores: IDE files (.vscode/, .idea/), cache files
- Ignores: test artifacts (screenshots/, videos/, playwright-report/)

### 📖 Documentation Files

#### `README.md`
- Complete project overview
- Installation instructions
- Test case summary (all 36 tests)
- Running tests (all commands)
- Features and best practices
- Troubleshooting guide

#### `QUICKSTART.md`
- Step-by-step installation
- All commands to run tests
- Test credentials
- Project organization
- Quick troubleshooting

#### `TEST_CASE_SUMMARY.md`
- Detailed breakdown of all 36 test cases
- Test execution flows with diagrams
- Test data used
- Assertions per test
- Coverage matrix

#### `.env.example`
- Template for environment variables
- BASE_URL, credentials, test data
- Browser and timeout configuration

### 🧪 Test Files

#### `tests/login.spec.ts` (15 Tests)
- **TC_01-TC_15**: Login page tests
- Positive tests: Valid login, form elements, button states
- Negative tests: Invalid credentials, empty fields, SQL injection
- Assertions: 50+ assertions total

#### `tests/corporateManagement.spec.ts` (11 Tests)
- **TC_16-TC_26**: Corporate management tests
- Tests for corporate management link, corporate ID input, launch button
- Tests for field validation, empty state behavior
- Multiple entry and flow completion tests

#### `tests/pttUserFlow.spec.ts` (10 Tests)
- **TC_27-TC_36**: PTT user page navigation tests
- Tests new tab opening and switching
- Tests header visibility and text verification
- Tests URL verification and page content loading
- Complete end-to-end flow test

### 📄 Page Objects (src/pages/)

#### `src/pages/loginPage.ts`
**Class**: LoginPage
**Methods**:
- navigateToLogin() - Navigate to login URL
- enterUsername(username) - Enter username
- enterPassword(password) - Enter password
- clickSignOn() - Click sign on button
- loginWithValidCredentials() - Full login flow
- loginWithInvalidCredentials() - Login with bad credentials
- isLoginFormDisplayed() - Check form visibility
- isUsernameFieldDisplayed() - Check username field
- isPasswordFieldDisplayed() - Check password field
- isErrorMessageDisplayed() - Check error message
- getErrorMessageText() - Get error text
- verifySuccessfulLogin() - Verify login success

#### `src/pages/corporateManagementPage.ts`
**Class**: CorporateManagementPage
**Methods**:
- clickCorporateManagement() - Click corporate management link
- enterCorporateID(id) - Enter corporate ID
- clickLaunch() - Click launch button
- isCorporateIDFieldDisplayed() - Check field visibility
- getCorporateIDValue() - Get field value
- clearCorporateIDField() - Clear field
- isLaunchButtonEnabled() - Check button state
- completeCorporateManagementFlow() - Complete flow

#### `src/pages/pttUserPage.ts`
**Class**: PTTUserPage
**Methods**:
- isOnPTTUserPage() - Check if on PTT user page
- isPTTUserHeaderVisible() - Check header visibility
- getPTTUserHeaderText() - Get header text
- verifyPTTUserHeaderText() - Verify expected text
- verifyCurrentURL() - Verify URL
- isPageContentLoaded() - Check content loaded
- getTableHeaders() - Get table column headers
- searchUser(term) - Search user
- hasAddUserButton() - Check add button

### 🛠️ Utilities (src/utils/)

#### `src/utils/constants.ts`
**Exports**:
- BASE_URL, LOGIN_URL, CSR_DASHBOARD_URL, PTT_USER_URL
- VALID_CREDENTIALS: { username, password }
- INVALID_CREDENTIALS: Array of invalid credential sets
- TEST_CORPORATE_ID: 'test_auto'
- EXPECTED_MESSAGES: Welcome title, corporate mgmt text, etc.
- TIMEOUTS: short (3s), medium (5s), long (10s), extraLong (15s)
- ERROR_MESSAGES: Login failed, invalid credentials, etc.

#### `src/utils/locators.ts`
**Exports**:
- LOGIN_PAGE_LOCATORS: Click button, input fields, error message
- CSR_DASHBOARD_LOCATORS: Dashboard elements
- CORPORATE_MANAGEMENT_LOCATORS: Corporate mgmt form
- PTT_USER_PAGE_LOCATORS: PTT user page elements
- COMMON_LOCATORS: Generic locators (loading, success, error)

#### `src/utils/helpers.ts`
**Functions**:
- waitForElement(page, locator, timeout) - Wait for element
- clickElement(page, locator) - Safe click
- fillInput(page, locator, text) - Safe fill-1
- getText(page, locator) - Get text content
- elementExists(page, locator) - Check existence
- getPageTitle(page) - Get page title
- waitForNavigation(page, action) - Wait for navigation
- hasErrorMessage(page) - Check error
- hasSuccessMessage(page) - Check success
- getInputValue(page, locator) - Get input value
- isElementVisible(page, locator) - Check visibility
- isElementEnabled(page, locator) - Check enabled
- waitForURL(page, pattern) - Wait for URL
- getCurrentUrl(page) - Get current URL
- handleAlert(page, accept) - Handle dialog
- waitForNewPage(context, action) - Wait for new tab
- clearCookies(page) - Clear cookies
- getCookies(page) - Get cookies

### 🔧 Fixtures (src/fixtures/)

#### `src/fixtures/loginFixture.ts`
**Class**: LoginFixture
**Methods**:
- performLogin(username, password) - Standard login flow
- performLoginWithInvalidCredentials() - Invalid login
- navigateAndVerifyLoginPage() - Navigate and verify
- getLoginPage() - Get LoginPage instance

## Code Statistics

| Component | Files | Lines | Purpose |
|-----------|-------|-------|---------|
| Test Files | 3 | 1,400+ | Test cases |
| Page Objects | 3 | 420+ | Page modeling |
| Utilities | 3 | 320+ | Helpers & constants |
| Fixtures | 1 | 60+ | Reusable components |
| Config Files | 3 | 140+ | Project setup |
| Documentation | 4 | 600+ | Guides & docs |
| **TOTAL** | **17** | **2,940+** | Complete project |

## Key Features by File

### Testing
- ✅ 36 test cases (TC_01-TC_36)
- ✅ Positive and negative scenarios
- ✅ Comprehensive assertions
- ✅ Multi-browser support

### Code Quality
- ✅ TypeScript (strict mode)
- ✅ Page Object Model pattern
- ✅ Reusable fixtures
- ✅ Readable locators
- ✅ Well-documented

### Documentation
- ✅ README with full guide
- ✅ QUICKSTART for installation
- ✅ TEST_CASE_SUMMARY for reference
- ✅ Code comments and JSDoc
- ✅ This file for structure

## How to Use This Project

1. **Read First**: README.md - Complete overview
2. **Quick Start**: QUICKSTART.md - Installation & first run
3. **Reference**: TEST_CASE_SUMMARY.md - Test details
4. **Configure**: .env.example - Set environment variables
5. **Run Tests**: Execute npm commands
6. **View Reports**: Open HTML report

## File Dependencies

```
tests/*.spec.ts
    ↓
src/fixtures/loginFixture.ts
    ↓
src/pages/*.ts
    ↓
src/utils/helpers.ts + src/utils/locators.ts
    ↓
src/utils/constants.ts
```

## Maintenance Notes

- **Update Locators**: Edit `src/utils/locators.ts` if UI changes
- **Update URLs**: Edit `src/utils/constants.ts` if endpoints change
- **Update Credentials**: Edit `src/utils/constants.ts` if creds change
- **Add Tests**: Create new test blocks in spec files
- **Add Helpers**: Extend `src/utils/helpers.ts`

---

**Total Files Created**: 17
**Total Lines of Code**: 2,940+
**Test Cases**: 36
**Documentation Pages**: 4

Created: March 2026
Version: 1.0.0
