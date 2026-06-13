import { test, expect } from '../fixtures/baseFixture';
import { getOrangeHRMTestData } from '../utils/TestDataFactory';
import { allure } from 'allure-playwright';

/**
 * TC_068 — OrangeHRM Login with IF Condition and WHILE Loop
 */
test.describe('TC_068: OrangeHRM IF/WHILE Login Flow', () => {
  test(
    'Login with invalid creds → IF alert visible → WHILE valid login → Logout @regression',
    async ({ orangeHRMPage }) => {
      await allure.epic('OrangeHRM');
      await allure.feature('Authentication');
      await allure.story('IF/WHILE Control Flow Login');
      await allure.owner('Ganesh');
      await allure.severity('critical');

      const data = getOrangeHRMTestData();

      await allure.step('Step 1: Navigate to OrangeHRM', async () => {
        await orangeHRMPage.navigateToApp(data.url);
      });

      await allure.step(`Step 2-3: Enter invalid credentials`, async () => {
        await orangeHRMPage.enterUsername(data.invalid_username);
        await orangeHRMPage.enterPassword(data.invalid_password);
      });

      await allure.step('Step 4: Click Login', async () => {
        await orangeHRMPage.clickLoginButton();
      });

      await allure.step('Step 5: Verify Invalid Credentials Alert', async () => {
        await orangeHRMPage.verifyInvalidAlert(data.expected_state);
      });

      await allure.step('Steps 6-14: IF/WHILE — Valid Login Flow', async () => {
        await orangeHRMPage.loginWithControlFlow(
          data.valid_username,
          data.valid_password,
          data.max_count
        );
      });

      await allure.step('Step 12: Verify Dashboard', async () => {
        await orangeHRMPage.verifyDashboard();
      });

      await allure.step('Steps 13-14: Logout', async () => {
        await orangeHRMPage.logout();
      });
    }
  );
});
