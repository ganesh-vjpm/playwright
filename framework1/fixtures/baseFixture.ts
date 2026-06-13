import { test as baseTest, Page, BrowserContext } from '@playwright/test';
import { DemoQAPage }               from '../pages/actions/DemoQAPage';
import { GlobalSQAPage }            from '../pages/actions/GlobalSQAPage';
import { OrangeHRMPage }            from '../pages/actions/OrangeHRMPage';
import { AutomationExercisePage }   from '../pages/actions/AutomationExercisePage';
import { Logger }                   from '../utils/Logger';

/**
 * Extended fixture — injects all Page Object instances into every test.
 * Uses Playwright's fixture mechanism (the enterprise standard pattern).
 *
 * Usage in tests:
 *   test('my test', async ({ demoQAPage, globalSQAPage }) => { ... })
 */
type PageFixtures = {
  demoQAPage:             DemoQAPage;
  globalSQAPage:          GlobalSQAPage;
  orangeHRMPage:          OrangeHRMPage;
  automationExercisePage: AutomationExercisePage;
};

export const test = baseTest.extend<PageFixtures>({
  demoQAPage: async ({ page }, use) => {
    Logger.info('Fixture: DemoQAPage created');
    await use(new DemoQAPage(page));
  },
  globalSQAPage: async ({ page }, use) => {
    Logger.info('Fixture: GlobalSQAPage created');
    await use(new GlobalSQAPage(page));
  },
  orangeHRMPage: async ({ page }, use) => {
    Logger.info('Fixture: OrangeHRMPage created');
    await use(new OrangeHRMPage(page));
  },
  automationExercisePage: async ({ page }, use) => {
    Logger.info('Fixture: AutomationExercisePage created');
    await use(new AutomationExercisePage(page));
  },
});

export { expect } from '@playwright/test';
