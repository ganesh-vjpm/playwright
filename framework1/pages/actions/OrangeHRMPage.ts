import { Page, expect } from '@playwright/test';
import { BasePage } from '../BasePage';
import { OrangeHRMLocators } from '../locators/OrangeHRMLocators';
import { Logger } from '../../utils/Logger';

/**
 * OrangeHRMPage — TC_068: Login with IF Condition and WHILE Loop
 */
export class OrangeHRMPage extends BasePage {
  private loc: OrangeHRMLocators;

  constructor(page: Page) {
    super(page);
    this.loc = new OrangeHRMLocators(page);
  }

  async navigateToApp(url: string): Promise<void> {
    await this.navigate(url);
    Logger.info('OrangeHRM: Navigated to login page');
  }

  async enterUsername(username: string): Promise<void> {
    await this.fill(this.loc.usernameField(), username, 'Username');
  }

  async enterPassword(password: string): Promise<void> {
    await this.fill(this.loc.passwordField(), password, 'Password');
  }

  async clickLoginButton(): Promise<void> {
    await this.click(this.loc.loginButton(), 'Login');
  }

  async isInvalidAlertVisible(): Promise<boolean> {
    try {
      await this.loc.invalidCredentialsAlert().waitFor({ state: 'visible', timeout: 5_000 });
      return true;
    } catch {
      return false;
    }
  }

  async verifyInvalidAlert(expectedState: string): Promise<void> {
    Logger.info(`OrangeHRM: Verify invalid credentials alert is ${expectedState}`);
    const isVisible = await this.isInvalidAlertVisible();
    if (expectedState.toLowerCase().includes('invalid') || expectedState === 'visible') {
      expect(isVisible).toBeTruthy();
      Logger.info('OrangeHRM: Invalid credentials alert is visible ✓');
    }
  }

  async isDashboardVisible(): Promise<boolean> {
    try {
      await this.loc.dashboardHeading().waitFor({ state: 'visible', timeout: 8_000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * IF/WHILE control flow from TC_068:
   * IF invalid alert visible → WHILE loop_count < max_count → enter valid creds
   */
  async loginWithControlFlow(
    validUsername: string,
    validPassword: string,
    maxCount: number
  ): Promise<void> {
    const invalidVisible = await this.isInvalidAlertVisible();

    // IF branch
    if (invalidVisible) {
      Logger.info('OrangeHRM: IF — Invalid credentials alert is visible');

      // WHILE loop
      let loopCount = 0;
      while (loopCount < maxCount) {
        Logger.info(`OrangeHRM: WHILE attempt ${loopCount + 1} of ${maxCount}`);

        await this.enterUsername(validUsername);
        await this.enterPassword(validPassword);
        await this.clickLoginButton();

        if (await this.isDashboardVisible()) {
          Logger.info(`OrangeHRM: Dashboard visible after ${loopCount + 1} attempt(s) ✓`);
          break;
        }
        loopCount++;
      }
    } else {
      Logger.warn('OrangeHRM: ELSE — Invalid credentials alert was NOT displayed');
    }
  }

  async verifyDashboard(): Promise<void> {
    await expect(this.loc.dashboardHeading()).toBeVisible({ timeout: 20_000 });
    Logger.info('OrangeHRM: Dashboard heading verified ✓');
  }

  async logout(): Promise<void> {
    await this.click(this.loc.userProfileMenu(), 'User Profile Menu');
    await this.click(this.loc.logoutMenuItem(), 'Logout');
    Logger.info('OrangeHRM: Logged out ✓');
  }
}
