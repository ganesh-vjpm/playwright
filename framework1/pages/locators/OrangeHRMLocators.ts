import { Page } from '@playwright/test';

/**
 * OrangeHRMLocators — Playwright locators for OrangeHRM.
 * Source: Objects sheet TC_068 → Attribute: playwright column.
 */
export class OrangeHRMLocators {
  constructor(private page: Page) {}

  usernameField          = () => this.page.getByRole('textbox', { name: 'Username' });
  passwordField          = () => this.page.getByRole('textbox', { name: 'Password' });
  loginButton            = () => this.page.getByRole('button', { name: 'Login' });
  invalidCredentialsAlert= () => this.page.locator('.oxd-alert-content-text');
  dashboardHeading       = () => this.page.getByRole('heading', { name: 'Dashboard' });
  userProfileMenu        = () => this.page.locator('.oxd-userdropdown-tab');
  logoutMenuItem         = () => this.page.getByRole('menuitem', { name: 'Logout' });
}
