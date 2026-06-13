import { test, expect } from '../fixtures/baseFixture';
import { getGlobalSQATestData } from '../utils/TestDataFactory';
import { allure } from 'allure-playwright';

/**
 * TC_065 — Customer Login with Hermoine Granger and Logout
 * GlobalSQA Banking Project (AngularJS)
 */
test.describe('TC_065: GlobalSQA Customer Login', () => {
  test(
    'Customer Login with Hermoine Granger and Logout @smoke @regression',
    async ({ globalSQAPage }) => {
      await allure.epic('GlobalSQA Banking');
      await allure.feature('Customer Login');
      await allure.story('Login and Logout');
      await allure.owner('Kartheek S');
      await allure.severity('critical');

      const data = getGlobalSQATestData();

      await allure.step('Step 1: Navigate to Banking URL', async () => {
        await globalSQAPage.navigateToApp(data.url);
      });

      await allure.step('Step 2: Click Customer Login button', async () => {
        await globalSQAPage.clickCustomerLogin();
      });

      await allure.step(`Step 3: Select ${data.username} from dropdown`, async () => {
        await globalSQAPage.selectCustomerName(data.username);
      });

      await allure.step('Step 4: Click Login', async () => {
        await globalSQAPage.clickLogin();
      });

      await allure.step(`Step 5: Verify Welcome Message: ${data.welcome_message}`, async () => {
        await globalSQAPage.verifyWelcomeMessage(data.welcome_message);
      });

      await allure.step('Step 6: Click Logout', async () => {
        await globalSQAPage.clickLogout();
      });
    }
  );
});
