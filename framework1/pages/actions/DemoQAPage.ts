import { Page, expect } from '@playwright/test';
import { BasePage } from '../BasePage';
import { DemoQALocators } from '../locators/DemoQALocators';
import { Logger } from '../../utils/Logger';

/**
 * DemoQAPage — TC_067: 138 UI interactions across 20 DemoQA pages.
 * Uses direct URL navigation to avoid ad-banner click interceptions.
 */
export class DemoQAPage extends BasePage {
  private loc: DemoQALocators;

  constructor(page: Page) {
    super(page);
    this.loc = new DemoQALocators(page);
  }

  /** Remove ad banners — DemoQA has sticky ads that block clicks */
  private async dismissAds(): Promise<void> {
    await this.page.evaluate(() => {
      document.querySelectorAll(
        '#fixedban, .ad-banner, [id*="google_ads"], [id*="aswift"], ins.adsbygoogle, iframe[id*="aswift"]'
      ).forEach((el) => el.remove());
    });
  }

  // ─── Navigation ─────────────────────────────────────────────────────────────
  async navigateToApp(url: string): Promise<void> {
    await this.navigate(url);
    await this.dismissAds();
  }

  async goTo(path: string): Promise<void> {
    await this.navigate(`https://demoqa.com${path}`);
    await this.dismissAds();
  }

  // ─── Text Box Page ───────────────────────────────────────────────────────────
  async fillTextBoxForm(fullName: string, email: string, current: string, permanent: string): Promise<void> {
    await this.goTo('/text-box');
    await this.loc.fullNameField().fill(fullName);
    await this.loc.emailField().fill(email);
    await this.loc.currentAddressField().fill(current);
    await this.loc.permanentAddressField().fill(permanent);
    Logger.info('Text Box form filled ✓');
  }

  async submitTextBoxForm(): Promise<void> {
    await this.loc.submitButton().click();
  }

  async verifyNameOutput(expectedText: string): Promise<void> {
    await expect(this.loc.nameOutput()).toContainText(expectedText, { timeout: 10_000 });
    Logger.info(`Name output verified: ${expectedText} ✓`);
  }

  async verifyEmailOutputVisible(): Promise<void> {
    await expect(this.loc.emailOutputText()).toBeVisible({ timeout: 10_000 });
  }

  // ─── Checkbox Page ───────────────────────────────────────────────────────────
  async doCheckBoxInteractions(): Promise<void> {
    await this.goTo('/checkbox');
    await this.loc.treeSwitcher().click();
    await this.loc.selectHomeCheckbox().check();
    await this.loc.selectDocsCheckbox().check();
    Logger.info('Checkbox interactions done ✓');
  }

  async verifyResultText(expected: string): Promise<void> {
    await expect(this.loc.resultText()).toContainText(expected, { timeout: 10_000 });
  }

  async doMoreCheckBoxInteractions(): Promise<void> {
    await this.loc.treeNodeSwitcher().click();
    await this.loc.selectWordFileCheckbox().check();
    await this.loc.treeNodeSwitcher().click();
    await this.loc.selectWorkSpaceCheckbox().check();
    await this.loc.treeSwitcherToggle().click();
    await this.loc.selectNotesCheckbox().check();
    await expect(this.loc.selectedResultText()).toBeVisible({ timeout: 10_000 });
  }

  // ─── Radio Button Page ───────────────────────────────────────────────────────
  async doRadioButtonInteractions(): Promise<void> {
    await this.goTo('/radio-button');
    await this.loc.yesRadioButton().check();
    await this.loc.impressiveRadioButton().check();
    await expect(this.loc.selectedImpressiveText()).toBeVisible({ timeout: 10_000 });
    await expect(this.loc.noRadioButton()).toBeDisabled();
    Logger.info('Radio button interactions done ✓');
  }

  // ─── Web Tables Page ─────────────────────────────────────────────────────────
  async fillWebTableRecord(data: {
    firstName: string; lastName: string; email: string;
    age: string; salary: string; department: string;
  }): Promise<void> {
    await this.goTo('/webtables');
    await this.loc.addButton().click();
    await this.loc.firstNameField().fill(data.firstName);
    await this.loc.lastNameField().fill(data.lastName);
    await this.loc.modalEmailField().fill(data.email);
    await this.loc.ageField().fill(data.age);
    await this.loc.salaryField().fill(data.salary);
    await this.loc.departmentField().fill(data.department);
    await this.loc.submitButton().click();
    Logger.info('Web table record added ✓');
  }

  async searchWebTable(email: string): Promise<void> {
    await this.loc.searchField().fill(email);
    await expect(this.loc.webTablesBody()).toContainText(email, { timeout: 10_000 });
    Logger.info(`Web table search verified: ${email} ✓`);
  }

  // ─── Buttons Page ────────────────────────────────────────────────────────────
  async doButtonInteractions(
    dblMsg: string, rightMsg: string, dynMsg: string
  ): Promise<void> {
    await this.goTo('/buttons');
    await this.dblClick(this.loc.doubleClickMeBtn());
    await expect(this.loc.doubleClickMessage()).toContainText(dblMsg, { timeout: 10_000 });
    await this.rightClick(this.loc.rightClickMeBtn());
    await expect(this.loc.rightClickMessage()).toContainText(rightMsg, { timeout: 10_000 });
    await this.click(this.loc.clickMeBtn(), 'Click Me');
    await expect(this.loc.dynamicClickMessage()).toContainText(dynMsg, { timeout: 10_000 });
    Logger.info('Button interactions done ✓');
  }

  // ─── Upload & Download ───────────────────────────────────────────────────────
  async verifyUploadDownloadPage(): Promise<void> {
    await this.goTo('/upload-download');
    await expect(this.page.getByText('Upload and Download')).toBeVisible({ timeout: 10_000 });
    Logger.info('Upload & Download page verified ✓');
  }

  // ─── Links Page ──────────────────────────────────────────────────────────────
  async doLinksInteractions(expectedLinkResponse: string): Promise<void> {
    await this.goTo('/links');
    await this.loc.createdLink().click();
    await expect(this.loc.linkResponse()).toContainText(expectedLinkResponse, { timeout: 10_000 });
    Logger.info('Links page verified ✓');
  }

  // ─── Dynamic Properties ──────────────────────────────────────────────────────
  async doDynamicProperties(): Promise<void> {
    await this.goTo('/dynamic-properties');
    await expect(this.loc.willEnable5SecBtn()).toBeEnabled({ timeout: 10_000 });
    await this.loc.willEnable5SecBtn().click();
    await this.loc.colorChangeBtn().click();
    await expect(this.loc.visibleAfter5SecBtn()).toBeVisible({ timeout: 10_000 });
    await this.loc.visibleAfter5SecBtn().click();
    Logger.info('Dynamic properties done ✓');
  }

  // ─── Browser Windows ─────────────────────────────────────────────────────────
  async doBrowserWindows(sampleHeadingText: string): Promise<void> {
    await this.goTo('/browser-windows');

    // New Tab
    const [newTab] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.loc.newTabButton().click(),
    ]);
    await newTab.waitForLoadState();
    await expect(newTab.locator('#sampleHeading')).toContainText(sampleHeadingText, { timeout: 10_000 });
    await newTab.close();

    // New Window
    const [newWin] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.loc.newWindowButton().click(),
    ]);
    await newWin.waitForLoadState();
    await newWin.close();

    Logger.info('Browser windows done ✓');
  }

  // ─── Alerts ──────────────────────────────────────────────────────────────────
  async doAlerts(): Promise<void> {
    await this.goTo('/alerts');
    // Alert 1
    this.acceptNextDialog();
    await this.loc.alertButton().click();
    // Timer Alert
    this.acceptNextDialog();
    await this.loc.timerAlertButton().click();
    await this.page.waitForTimeout(5_500);
    // Prompt
    this.acceptNextDialog();
    await this.loc.promptButton().click();
    Logger.info('Alerts done ✓');
  }

  // ─── Frames ──────────────────────────────────────────────────────────────────
  async doFrames(): Promise<void> {
    await this.goTo('/frames');
    await expect(this.loc.frame2InnerHeading()).toBeVisible({ timeout: 10_000 });
    Logger.info('Frames done ✓');
  }

  async doNestedFrames(expected12: string): Promise<void> {
    await this.goTo('/nestedframes');
    await expect(this.loc.nestedFramesHeading()).toContainText(expected12, { timeout: 10_000 });
    await expect(this.loc.nestedChildIframe()).toBeVisible({ timeout: 10_000 });
    Logger.info('Nested Frames done ✓');
  }

  // ─── Date Picker ─────────────────────────────────────────────────────────────
  async doDatePicker(year: string): Promise<void> {
    await this.goTo('/date-picker');
    await this.loc.datePicker().click();
    // select year
    await this.selectOption(this.loc.yearDropdown(), year);
    await this.loc.jan25thCell().click();
    // Date-Time picker
    await this.loc.dateTimePickerInput().click();
    await this.loc.june2026Header().click();
    await this.loc.juneButton().click();
    await this.loc.augustButton().click();
    await this.loc.year2026Button().click();
    await this.loc.year2031Button().click();
    await this.loc.fridayAug1stCell().click();
    await this.loc.time0100Option().click();
    await expect(this.loc.dateTimePickerInput()).toBeVisible({ timeout: 10_000 });
    Logger.info('Date Picker done ✓');
  }

  // ─── Slider ──────────────────────────────────────────────────────────────────
  async doSlider(value: string): Promise<void> {
    await this.goTo('/slider');
    await this.setRangeValue(this.loc.slider(), parseInt(value));
    await expect(this.loc.slider()).toBeVisible({ timeout: 10_000 });
    Logger.info(`Slider set to ${value} ✓`);
  }

  // ─── Tabs ────────────────────────────────────────────────────────────────────
  async doTabs(
    expectedHeading: string, expectedOrigin: string, expectedUse: string
  ): Promise<void> {
    await this.goTo('/tabs');
    await expect(this.loc.tabsHeading()).toContainText(expectedHeading, { timeout: 10_000 });
    await expect(this.loc.whatTabPanel()).toBeVisible({ timeout: 10_000 });
    await this.loc.originTab().click();
    await expect(this.loc.originField()).toContainText(expectedOrigin, { timeout: 10_000 });
    await this.loc.useTab().click();
    await expect(this.loc.useTabPanel()).toContainText(expectedUse, { timeout: 10_000 });
    Logger.info('Tabs done ✓');
  }

  // ─── Droppable ───────────────────────────────────────────────────────────────
  async doDroppable(): Promise<void> {
    await this.goTo('/droppable');
    await expect(this.loc.simpleTabPanel()).toBeVisible({ timeout: 10_000 });
    Logger.info('Droppable done ✓');
  }

  // ─── Book Store ──────────────────────────────────────────────────────────────
  async verifyBookStoreApp(expected: string): Promise<void> {
    await this.goTo('/books');
    await expect(this.page.getByText(expected).first()).toBeVisible({ timeout: 15_000 });
    Logger.info('Book Store verified ✓');
  }
}
