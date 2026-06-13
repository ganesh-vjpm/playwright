import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

/**
 * Playwright Config — Enterprise Grade
 * - Multi-browser support (Chromium, Firefox, WebKit)
 * - Allure + HTML reporters
 * - Retry on CI
 * - Parallel execution
 * - Screenshot/video on failure
 */
export default defineConfig({
  // ── Test Discovery ──────────────────────────────────────────────────────────
  testDir: './tests',
  testMatch: '**/*.spec.ts',

  // ── Execution ───────────────────────────────────────────────────────────────
  fullyParallel: false,          // run tests in a file sequentially (same as company practice)
  forbidOnly: !!process.env.CI, // fail if test.only accidentally left in
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : 1,
  timeout: 120_000,              // 2 min per test
  expect: { timeout: 20_000 },   // 20s for expect assertions

  // ── Reporter ────────────────────────────────────────────────────────────────
  reporter: [
    ['html',    { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results', detail: true, suiteTitle: true }],
    ['list'],
    ['junit',   { outputFile: 'test-results/results.xml' }],
  ],

  // ── Global Settings ─────────────────────────────────────────────────────────
  use: {
    baseURL:            process.env.BASE_URL || 'https://demoqa.com',
    headless:           process.env.HEADLESS !== 'false',
    viewport:           { width: 1280, height: 720 },
    actionTimeout:      20_000,
    navigationTimeout:  60_000,
    screenshot:         'only-on-failure',
    video:              'retain-on-failure',
    trace:              'retain-on-failure',
    ignoreHTTPSErrors:  true,
    locale:             'en-IN',
    timezoneId:         'Asia/Kolkata',
  },

  // ── Output Directories ───────────────────────────────────────────────────────
  outputDir: 'test-results',

  // ── Projects (Browsers) ──────────────────────────────────────────────────────
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
        },
      },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'] },
    },
  ],
});
