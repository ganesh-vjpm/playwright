import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/Logger';

/**
 * BasePage — parent of every Page Action class.
 * Wraps Playwright's Page API with logging, retries, and reusable helpers.
 * All page action classes extend this.
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ─── Navigation ─────────────────────────────────────────────────────────────

  async navigate(url: string): Promise<void> {
    Logger.info(`Navigate → ${url}`);
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  // ─── Click ──────────────────────────────────────────────────────────────────

  async click(locator: Locator, description = ''): Promise<void> {
    Logger.info(`Click: ${description || locator}`);
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async clickByRole(role: Parameters<Page['getByRole']>[0], name: string): Promise<void> {
    Logger.info(`Click by role: ${role} name="${name}"`);
    await this.page.getByRole(role, { name }).click();
  }

  async clickText(text: string): Promise<void> {
    Logger.info(`Click text: "${text}"`);
    await this.page.getByText(text, { exact: false }).first().click();
  }

  async jsClick(locator: Locator): Promise<void> {
    Logger.info(`JS Click: ${locator}`);
    await locator.evaluate((el: HTMLElement) => el.click());
  }

  async dblClick(locator: Locator): Promise<void> {
    Logger.info(`Double Click: ${locator}`);
    await locator.dblclick();
  }

  async rightClick(locator: Locator): Promise<void> {
    Logger.info(`Right Click: ${locator}`);
    await locator.click({ button: 'right' });
  }

  // ─── Input ──────────────────────────────────────────────────────────────────

  async fill(locator: Locator, value: string, description = ''): Promise<void> {
    Logger.info(`Fill ${description || ''}: "${value}"`);
    await locator.waitFor({ state: 'visible' });
    await locator.fill(value);
  }

  async type(locator: Locator, value: string, description = ''): Promise<void> {
    Logger.info(`Type ${description || ''}: "${value}"`);
    await locator.waitFor({ state: 'visible' });
    await locator.clear();
    await locator.fill(value);
  }

  async selectOption(locator: Locator, value: string): Promise<void> {
    Logger.info(`SelectOption: "${value}"`);
    await locator.selectOption(value);
  }

  async checkCheckbox(locator: Locator): Promise<void> {
    Logger.info(`Check checkbox`);
    if (!(await locator.isChecked())) await locator.check();
  }

  async setRangeValue(locator: Locator, value: number): Promise<void> {
    Logger.info(`Set range value: ${value}`);
    await locator.evaluate((el: HTMLInputElement, v: number) => {
      el.value = String(v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }, value);
  }

  // ─── Wait ───────────────────────────────────────────────────────────────────

  async waitForVisible(locator: Locator, timeout = 20_000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async waitForURL(pattern: string | RegExp): Promise<void> {
    await this.page.waitForURL(pattern, { timeout: 30_000 });
  }

  async waitMs(ms: number): Promise<void> {
    Logger.warn(`Static wait ${ms}ms`);
    await this.page.waitForTimeout(ms);
  }

  // ─── Get Text ────────────────────────────────────────────────────────────────

  async getText(locator: Locator): Promise<string> {
    const text = await locator.innerText();
    Logger.info(`getText: "${text}"`);
    return text;
  }

  async getInputValue(locator: Locator): Promise<string> {
    return locator.inputValue();
  }

  // ─── Assertions ─────────────────────────────────────────────────────────────

  async assertVisible(locator: Locator, message = ''): Promise<void> {
    Logger.info(`Assert visible: ${message}`);
    await expect(locator).toBeVisible({ timeout: 20_000 });
  }

  async assertHidden(locator: Locator, message = ''): Promise<void> {
    Logger.info(`Assert hidden: ${message}`);
    await expect(locator).toBeHidden({ timeout: 20_000 });
  }

  async assertText(locator: Locator, expected: string): Promise<void> {
    Logger.info(`Assert text contains: "${expected}"`);
    await expect(locator).toContainText(expected, { timeout: 20_000 });
  }

  async assertContainsText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toContainText(text, { timeout: 20_000 });
  }

  async assertURL(pattern: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(pattern, { timeout: 20_000 });
  }

  async assertEnabled(locator: Locator): Promise<void> {
    await expect(locator).toBeEnabled({ timeout: 20_000 });
  }

  async assertDisabled(locator: Locator): Promise<void> {
    await expect(locator).toBeDisabled({ timeout: 20_000 });
  }

  // ─── Visibility check (boolean) ───────────────────────────────────────────

  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  // ─── Scroll ─────────────────────────────────────────────────────────────────

  async scrollIntoView(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  // ─── Alert / Dialog ─────────────────────────────────────────────────────────

  async acceptNextDialog(): Promise<void> {
    this.page.once('dialog', (dialog) => {
      Logger.info(`Accepting dialog: "${dialog.message()}"`);
      dialog.accept();
    });
  }

  async dismissNextDialog(): Promise<void> {
    this.page.once('dialog', (dialog) => {
      Logger.info(`Dismissing dialog: "${dialog.message()}"`);
      dialog.dismiss();
    });
  }

  // ─── New Tab / Window ────────────────────────────────────────────────────────

  async waitForNewPage(): Promise<Page> {
    const newPagePromise = this.page.context().waitForEvent('page');
    return newPagePromise;
  }

  // ─── Screenshot ─────────────────────────────────────────────────────────────

  async screenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}_${Date.now()}.png` });
  }

  // ─── Frame ──────────────────────────────────────────────────────────────────

  frameLocator(selector: string) {
    return this.page.frameLocator(selector);
  }
}
