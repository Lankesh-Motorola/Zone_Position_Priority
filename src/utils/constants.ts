/**
 * Global Constants for WMS CSR Automation
 */

// Base URLs
export const BASE_URL = 'https://wms-dev-automtn.msiidcitgcloud.com';
export const LOGIN_URL = `${BASE_URL}/csrkodiak/login`;
export const CSR_DASHBOARD_URL = `${BASE_URL}/csrkodiak/dashboard`;
export const CORPORATE_MANAGEMENT_URL = `${BASE_URL}/csrkodiak/corporate-management`;
export const PTT_USER_URL = `${BASE_URL}/cat/static/cobalt-ngcatui/index.html#/cat/pttuser/list`;

// Test Credentials
export const VALID_CREDENTIALS = {
  username: 'wcsr_automation@moto.com',
  password: 'Motorola@123',
};

export const INVALID_CREDENTIALS = [
  { username: 'invalid@gmail.com', password: 'wrongpassword', description: 'Invalid email' },
  { username: 'wcsr_automation@moto.com', password: 'wrongpassword', description: 'Invalid password' },
  { username: '', password: 'Motorola@123', description: 'Empty username' },
  { username: 'wcsr_automation@moto.com', password: '', description: 'Empty password' },
  { username: '', password: '', description: 'Empty username and password' },
  { username: 'test@test.com', password: 'test123', description: 'Non-existent user' },
];

// Corporate ID for Testing
export const TEST_CORPORATE_ID = 'test_auto';

// Expected Messages and Text
export const EXPECTED_MESSAGES = {
  welcomeTitle: 'Welcome to Customer Service Representative Tool!',
  corporateManagementText: 'Corporate Management',
  corporateIdLabel: 'Enter Corporate ID',
  pttUserHeaderText: 'PTT User',
  signOnButtonText: 'Sign On',
};

// Wait Timeouts (in milliseconds)
export const TIMEOUTS = {
  short: 3000,
  medium: 5000,
  long: 10000,
  extraLong: 15000,
};

// Error Messages
export const ERROR_MESSAGES = {
  loginFailed: 'Login failed',
  invalidCredentials: 'Invalid credentials',
  pageNotFound: 'Page not found',
  sessionExpired: 'Session expired',
};
