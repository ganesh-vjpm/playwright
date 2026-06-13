import { test, expect } from '../fixtures/baseFixture';
import { getDemoQATestData } from '../utils/TestDataFactory';
import { allure } from 'allure-playwright';

/**
 * TC_067 — DemoQA 138 UI Interactions across 20 pages
 */
test.describe('TC_067: DemoQA 138 Steps', () => {
  test(
    'DemoQA 138 UI interactions across 20 pages @regression',
    async ({ demoQAPage }) => {
      await allure.epic('DemoQA');
      await allure.feature('Elements + Widgets + Interactions');
      await allure.story('138 UI Steps');
      await allure.owner('Ganesh');
      await allure.severity('normal');

      const d = getDemoQATestData();

      // ── Step 1: Navigate
      await allure.step('Step 1: Navigate to DemoQA', async () => {
        await demoQAPage.navigateToApp(d.url);
      });

      // ── Steps 5-17: Text Box
      await allure.step('Steps 5-17: Text Box form fill & verify', async () => {
        await demoQAPage.fillTextBoxForm(
          d.full_name, d.email, d.current_address, d.permanent_address
        );
        await demoQAPage.submitTextBoxForm();
        await demoQAPage.verifyNameOutput(d.expected_text_2);
        await demoQAPage.verifyEmailOutputVisible();
      });

      // ── Steps 18-30: Checkbox
      await allure.step('Steps 18-30: Checkbox interactions', async () => {
        await demoQAPage.doCheckBoxInteractions();
        await demoQAPage.verifyResultText(d.expected_text_3);
        await demoQAPage.doMoreCheckBoxInteractions();
      });

      // ── Steps 31-35: Radio Button
      await allure.step('Steps 31-35: Radio Button interactions', async () => {
        await demoQAPage.doRadioButtonInteractions();
      });

      // ── Steps 37-57: Web Tables
      await allure.step('Steps 37-57: Web Tables record add & search', async () => {
        await demoQAPage.fillWebTableRecord({
          firstName:  d.first_name,
          lastName:   d.last_name,
          email:      d.email_2,
          age:        d.age,
          salary:     d.salary,
          department: d.department,
        });
        await demoQAPage.searchWebTable(d.email_3);
      });

      // ── Steps 58-64: Buttons
      await allure.step('Steps 58-64: Button interactions', async () => {
        await demoQAPage.doButtonInteractions(
          d.expected_text_4,
          d.expected_text_5,
          d.expected_text_6
        );
      });

      // ── Steps 65-69: Upload & Download
      await allure.step('Steps 65-69: Upload & Download', async () => {
        await demoQAPage.verifyUploadDownloadPage();
      });

      // ── Steps 70-79: Links
      await allure.step('Steps 70-79: Links', async () => {
        await demoQAPage.doLinksInteractions(d.expected_text_8);
      });

      // ── Steps 80-84: Dynamic Properties
      await allure.step('Steps 80-84: Dynamic Properties', async () => {
        await demoQAPage.doDynamicProperties();
      });

      // ── Steps 88-97: Browser Windows
      await allure.step('Steps 88-97: Browser Windows', async () => {
        await demoQAPage.doBrowserWindows(d.expected_text_10);
      });

      // ── Steps 98-101: Alerts
      await allure.step('Steps 98-101: Alerts', async () => {
        await demoQAPage.doAlerts();
      });

      // ── Steps 102-110: Frames
      await allure.step('Steps 102-110: Frames & Nested Frames', async () => {
        await demoQAPage.doFrames();
        await demoQAPage.doNestedFrames(d.expected_text_12);
      });

      // ── Steps 111-126: Date Picker
      await allure.step('Steps 111-126: Date Picker', async () => {
        await demoQAPage.doDatePicker(d.year);
      });

      // ── Steps 127-129: Slider
      await allure.step('Steps 127-129: Slider', async () => {
        await demoQAPage.doSlider(d.slider_value);
      });

      // ── Steps 130-139: Tabs
      await allure.step('Steps 130-139: Tabs', async () => {
        await demoQAPage.doTabs(
          d.expected_text_15,
          d.expected_text_16,
          d.expected_text_17
        );
      });

      // ── Steps 140-142: Droppable
      await allure.step('Steps 140-142: Droppable', async () => {
        await demoQAPage.doDroppable();
      });

      // ── Steps 143-144: Book Store
      await allure.step('Steps 143-144: Book Store Application', async () => {
        await demoQAPage.verifyBookStoreApp(d.expected_text_19);
      });
    }
  );
});
