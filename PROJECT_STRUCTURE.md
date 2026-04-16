# Project Structure & POM Organization

## 📁 Folder Structure

```
AutoZone_Automation/
├── tests/
│   ├── auth.setup.spec.ts          ← Initial auth setup (runs first)
│   ├── login.spec.ts               ← Login verification tests
│   ├── corporateManagement.spec.ts ← Corporate Management flow
│   ├── pttUserFlow.spec.ts         ← PTT User flow
│   └── talkGroupFlow.spec.ts       ← Talk Group flow
│
├── src/
│   ├── fixtures/                   ← Test helpers & data setup
│   │   ├── loginFixture.ts         ← Login operations (reusable)
│   │   ├── preLoginHelper.ts       ← Login session management (NEW)
│   │   ├── pttUserFixture.ts       ← PTT User page launch
│   │   └── talkGroupFixture.ts     ← Talk Group navigation
│   │
│   ├── pages/                      ← Page Object Models
│   │   ├── loginPage.ts            ← Login page interactions
│   │   ├── corporateManagementPage.ts
│   │   ├── pttUserPage.ts
│   │   └── talkGroupPage.ts
│   │
│   └── utils/                      ← Constants & helpers
│       ├── constants.ts            ← Test data & credentials
│       ├── locators.ts             ← Element selectors
│       ├── testData.ts             ← Test datasets
│       └── helpers.ts              ← Common utilities
│
├── playwright.config.ts            ← Config with test dependencies
└── playwright/.auth/user.json       ← Auto-generated auth session
```

## 🔐 Login Session Flow

### **How It Works Now (FIXED)**

1. **First Run (No auth.json)**
   - `auth.setup.spec.ts` runs → performs login → creates `playwright/.auth/user.json`

2. **Subsequent Runs (auth.json exists)**
   - All spec files load auth from `playwright/.auth/user.json` via config
   - `PreLoginHelper.ensureLoggedIn()` detects existing auth
   - Navigates to dashboard without re-logging in
   - **Result: Only ONE login total across entire suite**

### **Key Components**

#### **PreLoginHelper (NEW)**
```typescript
// Location: src/fixtures/preLoginHelper.ts
// Purpose: Single responsibility - manage login session lifecycle

// Usage in any spec:
const preLogin = new PreLoginHelper();
await preLogin.ensureLoggedIn(sharedPage, context);
```

**Features:**
- ✅ Checks if auth file exists
- ✅ Reuses existing session if available
- ✅ Performs fresh login only if needed
- ✅ Saves new auth for next runs
- ✅ Handles navigation to ensure page is ready

#### **LoginFixture (Reusable)**
```typescript
// Location: src/fixtures/loginFixture.ts
// Purpose: Low-level login operations

// Used by PreLoginHelper when fresh login needed
const loginFixture = new LoginFixture(page);
await loginFixture.performLogin(username, password);
```

---

## 📋 Test Execution Order

```
1. auth.setup.spec.ts
   ├─ Runs once
   ├─ Creates auth.json
   └─ Saves session for all following tests

2. login.spec.ts (depends on auth.setup)
   ├─ Loads auth from config storageState
   └─ Tests login UI

3. corporateManagement.spec.ts (depends on login)
   ├─ Uses PreLoginHelper
   ├─ Loads existing auth or performs fresh login
   └─ Tests corporate management features

4. pttUserFlow.spec.ts (depends on corporateManagement)
   ├─ Uses PreLoginHelper
   ├─ Loads existing auth
   └─ Tests PTT user features

5. talkGroupFlow.spec.ts (depends on pttUserFlow)
   ├─ Uses PreLoginHelper
   ├─ Loads existing auth
   └─ Tests talk group features
```

**Config Dependencies (playwright.config.ts):**
```typescript
projects: [
  { name: 'auth setup', ... },
  { name: 'login', dependencies: ['auth setup'] },
  { name: 'corporate-management', dependencies: ['login'] },
  { name: 'ptt-user-flow', dependencies: ['corporate-management'] },
  { name: 'talk-group-flow', dependencies: ['ptt-user-flow'] },
]
```

---

## 🏗️ POM (Page Object Model) Organization

### **Principle: Each Page = One Class**

```
Page Objects (src/pages/)
├── LoginPage              → Handles login page interactions
├── CorporateManagementPage → Handles corporate management page
├── PTTUserPage           → Handles PTT user page
└── TalkGroupPage         → Handles talk group page
```

### **Example POM Structure**

```typescript
export class CorporateManagementPage {
  constructor(page: Page) { /* ... */ }

  // Getters for elements
  get enterCorpID() { return this.page.locator(...); }
  get launchBtn() { return this.page.locator(...); }

  // Methods for interactions
  async enterCorporateID(id: string) { /* ... */ }
  async clickLaunch() { /* ... */ }
  async clickCorporateManagement() { /* ... */ }

  // Reusable utility methods
  async autoWaitLoadState(state: string) { /* ... */ }
  async autoClick(element: Locator) { /* ... */ }
}
```

### **POM Best Practices Applied**
✅ **Single Responsibility** - Each class handles ONE page
✅ **Encapsulation** - Locators private, methods public
✅ **Reusability** - Common methods (autoClick, autoWait)
✅ **Maintainability** - Locators in utils/locators.ts
✅ **Readability** - Getter/method names describe action

---

## 🛠️ Fixtures (Test Helpers)

### **Purpose: Compose complex workflows**

```typescript
// High-level fixture - uses POM + other fixtures
export class PTTUserFixture {
  async launchPTTUserPage(page, context) {
    // Uses CorporateManagementPage POM
    // Waits for new page
    // Returns initialized PTTUserPage POM
  }
}
```

---

## 🔄 Login Session Lifecycle

### **File: playwright/.auth/user.json**

**Created by:**
- `auth.setup.spec.ts` (on first run)
- `corporateManagementPage` (after fresh login)

**Loaded by:**
- All projects via `storageState` in playwright.config.ts
- `PreLoginHelper` checks existence

**Benefits:**
- ✅ Single login for entire suite
- ✅ Session persists across runs
- ✅ Faster test execution
- ✅ Reliable auth state

### **When Auth File is Invalid**
```bash
# Delete the auth file to force fresh login
rm playwright/.auth/user.json

# Next test run will:
# 1. PreLoginHelper detects missing auth
# 2. Performs fresh login
# 3. Recreates playwright/.auth/user.json
```

---

## 📝 Recent Changes

### **What Was Fixed**

| Issue | Solution |
|-------|----------|
| Login not persisting | PreLoginHelper + storageState |
| Multiple logins | Smart auth file checking |
| talkGroupFlow had no login | Added PreLoginHelper |
| Complex login logic in pttUserFlow | Simplified with PreLoginHelper |
| Session file not saved from corporateManagement | PreLoginHelper handles it |

### **Files Modified**
- ✏️ `corporateManagement.spec.ts` - Uses PreLoginHelper
- ✏️ `pttUserFlow.spec.ts` - Uses PreLoginHelper (cleaner code)
- ✏️ `talkGroupFlow.spec.ts` - Added PreLoginHelper
- ✨ `preLoginHelper.ts` - NEW (centralized login logic)

---

## ✅ How to Run Tests

### **Run all tests in order**
```bash
npx playwright test --workers=1
```

### **Run specific test file**
```bash
npx playwright test tests/corporateManagement.spec.ts
```

### **Run with headed browser**
```bash
npx playwright test --workers=1 --headed
```

### **Run single test**
```bash
npx playwright test -g "TC_12"
```

---

## 🎯 Summary

- **Login happens only ONCE** across entire test suite
- **Each spec file** uses PreLoginHelper for smart session management
- **POM pattern** clearly separates page interactions from test logic
- **Fixtures** compose complex workflows using multiple POMs
- **Auth session** persists in `playwright/.auth/user.json` for fast subsequent runs
