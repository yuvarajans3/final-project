import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  //retries: 1,
  reporter: [['html', { outputFolder: 'playwright-report' }], ['list'],['allure-playwright', { outputFolder: 'allure-results' }]],

  use: {
    browserName: 'chromium',
    channel: 'chrome',
    headless: false,
    
    screenshot: 'on',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    baseURL: 'https://www.easemytrip.com',
  },
});
