/**
 * Page Locators - Organized by page
 * Locators are in readable format with descriptive names
 */

export const LOGIN_PAGE_LOCATORS = {
  // Login form elements
  usernameInput: '#username',
  passwordInput: '#password',
  signOnButton: 'button[title="Sign On"]',
  loginForm: 'form[class*="login"]',
  errorMessage: '[class*="error"], [class*="alert-danger"]',
  pageTitle: 'h1, .page-title',
  loginContainer: '[class*="login-container"], [class*="auth-container"]',
};

export const CSR_DASHBOARD_LOCATORS = {
  // Dashboard/Welcome page elements
  welcomeTitle: 'h1, [class*="welcome-title"]',
  welcomeMessage: '[class*="welcome-message"]',
  mainContent: '[class*="main-content"], main',
  navigationMenu: '[class*="navigation"], [class*="menu"]',
  userProfile: '[class*="user-profile"], [class*="header-user"]',
};

export const CORPORATE_MANAGEMENT_LOCATORS = {
  // Corporate Management page elements
  corporateManagementLink: 'a:has-text("Corporate Management"), button:has-text("Corporate Management"), [class*="corporate-management"]',
  corporateManagementText: 'text=Corporate Management',
  corporateIDInput: 'input[placeholder="Enter Corporate ID"]',
  launchButton: 'button:has-text("Launch"), [class*="launch-btn"]',
  corporateIDField: 'input[placeholder="Enter Corporate ID"]',
  submitButton: 'button[type="submit"], button:has-text("Submit")',
  cancelButton: 'button:has-text("Cancel")',
};

export const PTT_USER_PAGE_LOCATORS = {
  // PTT User page elements
  pttUserHeader: '#ptt-header',
  pttUserTitle: 'h1:has-text("PTT User")',
  pttUserTable: '[class*="user-table"], table',
  pttUserList: '[class*="user-list"]',
  pageContent: '[class*="content"], main',
  addUserButton: 'button:has-text("Add User")',
  searchInput: 'input[placeholder*="Search"]',
};

// Generic locators that can be reused
export const COMMON_LOCATORS = {
  pageTitle: 'title',
  header: 'header',
  footer: 'footer',
  loadingSpinner: '[class*="spinner"], [class*="loading"]',
  loadingOverlay: '[class*="overlay"], [class*="modal-backdrop"]',
  successMessage: '[class*="success"], [class*="alert-success"]',
  warningMessage: '[class*="warning"], [class*="alert-warning"]',
  errorAlertMessage: '[class*="error"], [class*="alert-danger"]',
  confirmButton: 'button:has-text("OK"), button:has-text("Confirm")',
  closeButton: 'button:has-text("Close"), button[aria-label="Close"]',
  backButton: 'button:has-text("Back"), a:has-text("Back")',
};
