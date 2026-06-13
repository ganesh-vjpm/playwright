import { Page } from '@playwright/test';

/**
 * GlobalSQALocators — Playwright locators for GlobalSQA Banking Project.
 * Source: Objects sheet TC_065 → Attribute: playwright column.
 */
export class GlobalSQALocators {
  constructor(private page: Page) {}

  customerLoginButton = () => this.page.getByRole('button', { name: 'Customer Login' });
  yourNameDropdown    = () => this.page.locator('#userSelect');
  loginButton         = () => this.page.getByRole('button', { name: 'Login' });
  welcomeMessage      = () => this.page.getByText('Welcome Hermoine Granger !!');
  logoutButton        = () => this.page.getByRole('button', { name: 'Logout' });
}
