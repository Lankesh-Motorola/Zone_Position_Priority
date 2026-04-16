# WMS CSR Automation - Playwright TypeScript

A comprehensive test automation suite for WMS (Warehouse Management System) Customer Service Representative application using Playwright and TypeScript.

## 📋 Project Overview

This project provides end-to-end automation testing for:
- **Login Page**: 15 test cases covering positive and negative scenarios
- **Corporate Management**: 11 test cases for corporate ID management
- **PTT User Page**: 10 test cases for PTT user operations

**Total: 36 Test Cases (20-25+ as per requirements)**

## 📁 Project Structure

```
AutoZone_Automation/
├── src/
│   ├── pages/
│   │   ├── loginPage.ts              # Login page object model
│   │   ├── corporateManagementPage.ts # Corporate management page object model
│   │   └── pttUserPage.ts            # PTT User page object model
│   ├── utils/
│   │   ├── constants.ts              # URLs, credentials, test data
│   │   ├── locators.ts               # Page locators in readable format
│   │   └── helpers.ts                # Utility functions
│   └── fixtures/
│       └── loginFixture.ts           # Reusable login fixture
├── tests/
│   ├── login.spec.ts                 # Login test suite (15 tests)
│   ├── corporateManagement.spec.ts   # Corporate management tests (11 tests)
│   └── pttUserFlow.spec.ts           # PTT user flow tests (10 tests)
├── playwright.config.ts              # Playwright configuration
├── package.json                      # Dependencies and scripts
├── tsconfig.json                     # TypeScript configuration
└── README.md                         # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ (LTS recommended)
- npm or yarn
- Git

### Installation

1. **Clone or navigate to the project**
```bash
cd AutoZone_Automation
```

2. **Install dependencies**
```bash
npm install
```

3. **Verify Playwright browsers are installed**
```bash
npx playwright install
```

## 🧪 Test Cases Summary

### TC_01-TC_15: Login Page Tests
- **TC_01**: Verify login page loads with all required elements
- **TC_02**: Successful login with valid credentials
- **TC_03**: Login fails with invalid email
- **TC_04**: Login fails with incorrect password
- **TC_05**: Login fails with empty username
- **TC_06**: Login fails with empty password
- **TC_07**: Login fails with both empty
- **TC_08**: Verify password field masks input
- **TC_09**: Verify form elements have proper attributes
- **TC_10**: Verify Sign On button is clickable
- **TC_11**: Login fails with SQL injection attempt
- **TC_12**: Verify login page URL is correct
- **TC_13**: Verify page title on login page
- **TC_14**: Multiple failed login attempts
- **TC_15**: Verify login navigates to CSR dashboard

### TC_16-TC_26: Corporate Management Tests
- **TC_16**: Verify Corporate Management link is accessible
- **TC_17**: Verify Corporate ID input field is displayed
- **TC_18**: Verify "Enter Corporate ID" label is present
- **TC_19**: Successfully enter valid Corporate ID
- **TC_20**: Verify Launch button is clickable
- **TC_21**: Verify Corporate ID field accepts input
- **TC_22**: Verify empty Corporate ID field behavior
- **TC_23**: Verify Launch button state with empty ID
- **TC_24**: Complete corporate management flow
- **TC_25**: Verify multiple Corporate ID entries
- **TC_26**: Verify Corporate Management page title

### TC_27-TC_36: PTT User Flow Tests
- **TC_27**: Verify navigation to PTT User page with new tab
- **TC_28**: Verify PTT User page header is visible
- **TC_29**: Verify PTT User header contains expected text
- **TC_30**: Verify page title on PTT User page
- **TC_31**: Verify current URL matches expected pattern
- **TC_32**: Verify PTT User page is fully loaded
- **TC_33**: Verify different Corporate IDs navigate to PTT User
- **TC_34**: Verify PTT User page layout and structure
- **TC_35**: Verify PTT User page title contains keywords
- **TC_36**: Complete end-to-end flow

## 🎯 Running Tests

### Run all tests
```bash
npm test
```

### Run specific test file
```bash
npm run test:login      # Login tests only
npm run test:corporate  # Corporate Management tests only
npm run test:pttuser    # PTT User flow tests only
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Debug tests
```bash
npm run test:debug
```

### Generate and view HTML report
```bash
npm run test:report
```

## 🔐 Credentials

### Test Credentials
- **Username**: `ciwcsr3@gmail.com`
- **Password**: `Kodiak@12345678901`

### Test Corporate ID
- **Corporate ID**: `test_auto`

> ⚠️ Note: These credentials are hardcoded in `src/utils/constants.ts` for test purposes only. In production, use environment variables.

## 🏗️ Key Features

### Reusable Login Fixture
The `LoginFixture` class provides consistent login handling across all tests:
```typescript
const loginFixture = new LoginFixture(page);
await loginFixture.performLogin();
```

### Page Object Models
- **LoginPage**: Handles all login-related operations
- **CorporateManagementPage**: Manages corporate management flow
- **PTTUserPage**: Handles PTT user page operations

### Helper Functions
Utility functions in `src/utils/helpers.ts`:
- `waitForElement()`: Safe element waiting
- `fillInput()`: Safe input filling
- `clickElement()`: Safe element clicking
- `getText()`: Get element text content
- `isElementVisible()`: Check element visibility
- `waitForNavigation()`: Wait for page navigation

### Readable Locators
All locators in `src/utils/locators.ts` use descriptive names:
```typescript
LOGIN_PAGE_LOCATORS = {
  usernameInput: '#username',
  passwordInput: '#password',
  signOnButton: 'button[title="Sign On"]',
  // ... more locators
}
```

## 🌍 Base URL Configuration

Base URL is configured in `playwright.config.ts`:
```typescript
use: {
  baseURL: 'https://wms-dev-automtn.msiidcitgcloud.com',
}
```

All URLs are constructed in `src/utils/constants.ts`:
```typescript
export const LOGIN_URL = `${BASE_URL}/csrkodiak/login`;
export const CSR_DASHBOARD_URL = `${BASE_URL}/csrkodiak/dashboard`;
```

## 📊 Assertions Used

Tests include comprehensive assertions:
- **Title assertions**: Verify page titles
- **URL assertions**: Verify navigation URLs
- **Visibility assertions**: Check element visibility
- **Text assertions**: Verify text content
- **State assertions**: Check element states (enabled, focused)
- **Multiple assertions**: Multiple checks per test

## 🔧 Configuration

### playwright.config.ts
- Browser: Chromium, Firefox, WebKit
- Mobile testing: Pixel 5, iPhone 12
- Screenshots: Only on failure
- Trace: On first retry
- Reporters: HTML report
- Retries: 2 on CI, 0 locally

### tsconfig.json
- Target: ES2020
- Module: CommonJS
- Strict mode: Enabled
- Path mapping: `@pages/*`, `@utils/*`, `@fixtures/*`

## 📝 Best Practices Implemented

✅ **Page Object Model Pattern** - Clean separation of concerns
✅ **Reusable Fixtures** - Login logic reused across tests
✅ **Readable Locators** - Descriptive locator names
✅ **Comprehensive Assertions** - Multiple checks per test
✅ **Error Handling** - Proper wait times and error messages
✅ **Setup/Teardown** - Proper test initialization
✅ **TypeScript** - Type-safe code
✅ **Meaningful Test Names** - Clear test descriptions
✅ **Test Organization** - Grouped by functionality
✅ **Documentation** - Comments and JSDoc

## 🚨 Troubleshooting

### Tests fail to find elements
- Increase timeout values in `TIMEOUTS` constant
- Verify selectors match current application UI
- Update locators in `src/utils/locators.ts`

### Login fails
- Verify credentials in `src/utils/constants.ts`
- Check if application URL is accessible
- Verify network connectivity

### New tab opens but new page not detected
- The tests use `context.waitForEvent('page')` to detect new tabs
- Ensure the application opens new tabs correctly

## 📚 Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## 📄 License

This project is proprietary and for authorized use only.

## 👥 Contributors

AutoZone Automation Team

---

**Last Updated**: March 2026
**Version**: 1.0.0
