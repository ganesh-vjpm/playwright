/**
 * constants/index.ts — Central registry of all framework constants.
 * No magic strings anywhere else in the codebase.
 */

// ─── URLs ────────────────────────────────────────────────────────────────────
export const URLS = {
  DEMOQA:            'https://demoqa.com',
  GLOBALSQA:         'https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login',
  ORANGEHRM:         'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
  AUTOMATIONEXERCISE:'https://automationexercise.com',
  BLAZEDEMO:         'http://blazedemo.com',
} as const;

// ─── Tags ────────────────────────────────────────────────────────────────────
export const TAGS = {
  SMOKE:      '@smoke',
  REGRESSION: '@regression',
  E2E:        '@e2e',
  API:        '@api',
  SANITY:     '@sanity',
} as const;

// ─── Timeouts ─────────────────────────────────────────────────────────────────
export const TIMEOUTS = {
  DEFAULT:    20_000,
  NAVIGATION: 60_000,
  LONG:       120_000,
  SHORT:      5_000,
} as const;

// ─── Test Data ────────────────────────────────────────────────────────────────
export const TESTDATA = {
  FILE: 'testdata/walnut-test-cases-selected-2026-06-12.xlsx',
  SHEET_TEST_DATA:   'Test Data',
  SHEET_OBJECTS:     'Objects',
  SHEET_TEST_CASES:  'Test Cases Export',
  DATASET_TC067:     'Test Data - TC_067',
  DATASET_TC065:     'Test Data - TC_032',
  DATASET_TC068:     'Test Data - TC_068',
  DATASET_TC066:     'Test Data - TC_098',
} as const;

// ─── Browsers ─────────────────────────────────────────────────────────────────
export const BROWSERS = {
  CHROMIUM: 'chromium',
  FIREFOX:  'firefox',
  WEBKIT:   'webkit',
} as const;

// ─── Status ───────────────────────────────────────────────────────────────────
export const STATUS = {
  PASS:  'pass',
  FAIL:  'fail',
  SKIP:  'skip',
} as const;
