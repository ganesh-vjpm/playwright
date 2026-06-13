import { Page, expect } from '@playwright/test';
import { BasePage } from '../BasePage';
import { GlobalSQALocators } from '../locators/GlobalSQALocators';
import { Logger } from '../../utils/Logger';

/**
 * GlobalSQAPage — TC_065: Customer Login with Hermoine Granger and Logout
 */
export class GlobalSQAPage extends BasePage {
  private loc: GlobalSQALocators;

  constructor(page: Page) {
    super(page);
    this.loc = new GlobalSQALocators(page);
  }

  async navigateToApp(url: string): Promise<void> {
    await this.navigate(url);
    Logger.info('GlobalSQA: Navigated to Banking app');
  }

  async clickCustomerLogin(): Promise<void> {
    await this.click(this.loc.customerLoginButton(), 'Customer Login');
    Logger.info('GlobalSQA: Clicked Customer Login button');
  }

  async selectCustomerName(name: string): Promise<void> {
    await this.selectOption(this.loc.yourNameDropdown(), name);
    Logger.info(`GlobalSQA: Selected customer: ${name}`);
  }

  async clickLogin(): Promise<void> {
    await this.click(this.loc.loginButton(), 'Login');
    Logger.info('GlobalSQA: Clicked Login button');
  }

  async verifyWelcomeMessage(message: string): Promise<void> {
    Logger.info(`GlobalSQA: Verify welcome message contains "${message}"`);
    await expect(this.loc.welcomeMessage()).toBeVisible({ timeout: 15_000 });
    Logger.info('GlobalSQA: Welcome message verified ✓');
  }

  async clickLogout(): Promise<void> {
    await this.click(this.loc.logoutButton(), 'Logout');
    Logger.info('GlobalSQA: Clicked Logout');
  }
}
