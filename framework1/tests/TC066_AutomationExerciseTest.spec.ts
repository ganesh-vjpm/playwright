import { test, expect } from '../fixtures/baseFixture';
import { getAutomationExerciseTestData } from '../utils/TestDataFactory';
import { allure } from 'allure-playwright';

/**
 * TC_066 — User Authentication Flow on AutomationExercise.com
 * 122 steps across 7 pages
 */
test.describe('TC_066: AutomationExercise E2E User Authentication', () => {
  test(
    'Full user registration → products → cart → checkout → contact → logout @regression @e2e',
    async ({ automationExercisePage }) => {
      await allure.epic('AutomationExercise');
      await allure.feature('User Authentication Flow');
      await allure.story('E2E Purchase Flow');
      await allure.owner('ganesh');
      await allure.severity('critical');

      const d = getAutomationExerciseTestData();

      // ── Navigation
      await allure.step('Step 1: Navigate to AutomationExercise', async () => {
        await automationExercisePage.navigateToApp(d.url);
      });

      // ── Signup
      await allure.step('Step 2-3: Click Signup/Login', async () => {
        await automationExercisePage.clickSignupLogin();
      });

      await allure.step('Steps 4-8: Enter signup details', async () => {
        await automationExercisePage.enterSignupName(d.name_field_in_new_user_signup);
        await automationExercisePage.enterSignupEmail(d.email_address_field_in_new_user_signup);
        await automationExercisePage.clickSignup();
      });

      // ── Account Creation
      await allure.step('Steps 9-25: Fill Account Creation Form', async () => {
        await automationExercisePage.fillAccountCreationForm({
          password:  d.password_field,
          dobDay:    d.dob_day_dropdown,
          dobMonth:  d.dob_month_dropdown,
          dobYear:   d.dob_year_dropdown,
          firstName: d.first_name_field,
          lastName:  d.last_name_field,
          company:   d.company_field,
          address:   d.address_field,
          state:     d.state_field,
          city:      d.city_field,
          zipcode:   d.zipcode_field,
          mobile:    d.mobile_number_field,
        });
      });

      await allure.step('Steps 26-29: Create Account & Continue', async () => {
        await automationExercisePage.clickCreateAccount();
        await automationExercisePage.verifyAccountCreated();
        await automationExercisePage.clickContinue();
      });

      // ── Products — First Product
      await allure.step('Steps 30-36: Search & view first product', async () => {
        await automationExercisePage.clickProducts();
        await automationExercisePage.verifyAllProductsHeading();
        await automationExercisePage.searchProduct(d.search_product_field);
        await automationExercisePage.clickViewFirstProduct();
      });

      await allure.step('Steps 37-42: Set qty and add to cart', async () => {
        const name  = await automationExercisePage.getProductName();
        const price = await automationExercisePage.getProductPrice();
        console.log(`Product 1: ${name} @ ${price}`);
        await automationExercisePage.setQuantity(d.quantity_spinbutton);
        await automationExercisePage.clickAddToCart();
        await automationExercisePage.clickContinueShopping();
      });

      // ── Products — Second Product
      await allure.step('Steps 43-50: Search & add second product', async () => {
        await automationExercisePage.clickProducts();
        await automationExercisePage.searchProduct(d.search_product_field_2);
        await automationExercisePage.clickViewFirstProduct();
        await automationExercisePage.clickAddToCart();
        await automationExercisePage.clickContinueShopping();
      });

      // ── Review
      await allure.step('Steps 51-60: Submit product review', async () => {
        await automationExercisePage.clickProducts();
        await automationExercisePage.searchProduct(d.search_product_field);
        await automationExercisePage.clickViewFirstProduct();
        await automationExercisePage.submitReview(
          d.your_name_field,
          d.email_address_field,
          d.add_review_here_textarea
        );
      });

      // ── Category Browsing
      await allure.step('Steps 61-75: Browse categories', async () => {
        await automationExercisePage.navigateToApp(d.url);
        await automationExercisePage.browseWomenDress();
        await automationExercisePage.navigateToApp(d.url);
        await automationExercisePage.browseMenTshirts();
        await automationExercisePage.navigateToApp(d.url);
        await automationExercisePage.browseKidsDress();
      });

      // ── Brand Browsing
      await allure.step('Steps 76-88: Browse brands', async () => {
        await automationExercisePage.navigateToApp(d.url);
        await automationExercisePage.browsePoloBrand();
        await automationExercisePage.navigateToApp(d.url);
        await automationExercisePage.browseHMBrand();
      });

      // ── Subscription
      await allure.step('Step 89: Subscribe from footer', async () => {
        await automationExercisePage.navigateToApp(d.url);
        await automationExercisePage.subscribeWithEmail(d.subscription_email_field_in_footer);
      });

      // ── Cart & Checkout
      await allure.step('Steps 90-100: Cart → Checkout → Place Order', async () => {
        await automationExercisePage.clickCart();
        await automationExercisePage.clickProceedToCheckout();
        await automationExercisePage.enterOrderComment(d.order_comment_textbox);
        await automationExercisePage.clickPlaceOrder();
      });

      // ── Payment
      await allure.step('Steps 101-110: Fill payment & confirm', async () => {
        await automationExercisePage.fillPaymentDetails({
          nameOnCard:  d.name_on_card_field,
          cardNumber:  d.card_number_field,
          cvc:         d.cvc_field,
          expiryMonth: d.expiration_month_field,
          expiryYear:  d.expiration_year_field,
        });
        await automationExercisePage.clickPayAndConfirm();
        await automationExercisePage.verifyOrderPlaced();
        await automationExercisePage.clickDownloadInvoice();
      });

      // ── Contact Us
      await allure.step('Steps 111-118: Contact Us form', async () => {
        await automationExercisePage.navigateToApp(d.url);
        await automationExercisePage.goToContactUs();
        await automationExercisePage.fillAndSubmitContactForm({
          name:    d.name_field,
          email:   d.email_field,
          subject: d.subject_field,
          message: d.message_field,
        });
        await automationExercisePage.verifyContactSuccess();
      });

      // ── Logout
      await allure.step('Steps 119-122: Logout & verify login page', async () => {
        await automationExercisePage.navigateToApp(d.url);
        await automationExercisePage.logout();
        await automationExercisePage.verifyLoginPage();
      });
    }
  );
});
