import { defineConfig, devices } from '@playwright/test';

export const STORAGE_STATE = 'playwright/.auth/user.json';

export default defineConfig({
  testDir: './tests',
  maxFailures: undefined, 
  fullyParallel: false,
  workers: 1,
  reporter: 'html',
  timeout: 120000,
  use: {
    baseURL: 'https://wms-dev-automtn.msiidcitgcloud.com',
    trace: 'on-first-retry',
    ignoreHTTPSErrors: true,
    viewport: null,
    deviceScaleFactor: undefined,
    launchOptions: {
      args: ['--start-maximized'],
      slowMo: 2000, 
    }
  },

  projects: [
    {
      name: 'setup',
      testMatch: /01_auth\.setup\.spec\.ts/,
    },
    {
      name: 'login tests',
      testMatch: /02_login\.spec\.ts/,
      use: { 
        browserName: 'chromium',
      },
    },
    {
      name: 'authenticated tests',
      testMatch: /0[3-9]_.*\.spec\.ts/,
      dependencies: ['setup'],
      use: { 
        browserName: 'chromium',
        storageState: STORAGE_STATE,
      },
    },
  ],
});