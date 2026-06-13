import { Page, expect } from '@playwright/test';
import { BasePage } from '../BasePage';
import { AutomationExerciseLocators } from '../locators/AutomationExerciseLocators';
import { Logger } from '../../utils/Logger';

/**
 * AutomationExercisePage — TC_066: User Authentication Flow (122 steps)
 */
export class AutomationExercisePage extends BasePage {
  private loc: AutomationExerciseLocators;

  constructor(page: Page) {
    super(page);
    this.loc = new AutomationExerciseLocators(page);
  }

  async navigateToApp(url: string): Promise<void> {
    await this.navigate(url);
  }

  // ─── Home ──────────────────────────────────────────────────────────────────
  async clickSignupLogin(): Promise<void> {
    await this.click(this.loc.signupLoginLink(), 'Signup/Login');
  }

  async verifyLoggedInAs(name: string): Promise<void> {
    await expect(this.loc.loggedInAs()).toContainText(name, { timeout: 15_000 });
    Logger.info(`Logged in as: ${name} ✓`);
  }

  // ─── Signup ────────────────────────────────────────────────────────────────
  async enterSignupName(name: string): Promise<void> {
    await this.fill(this.loc.nameFieldNewSignup(), name, 'Signup Name');
  }

  async enterSignupEmail(email: string): Promise<void> {
    await this.fill(this.loc.emailFieldNewSignup(), email, 'Signup Email');
  }

  async clickSignup(): Promise<void> {
    await this.click(this.loc.signupButton(), 'Signup');
  }

  // ─── Account Creation ──────────────────────────────────────────────────────
  async fillAccountCreationForm(data: {
    password: string; dobDay: string; dobMonth: string; dobYear: string;
    firstName: string; lastName: string; company: string; address: string;
    state: string; city: string; zipcode: string; mobile: string;
  }): Promise<void> {
    await this.loc.mrRadioButton().check();
    await this.fill(this.loc.passwordField(), data.password, 'Password');
    await this.selectOption(this.loc.dobDayDropdown(),   data.dobDay);
    await this.selectOption(this.loc.dobMonthDropdown(), data.dobMonth);
    await this.selectOption(this.loc.dobYearDropdown(),  data.dobYear);
    await this.loc.newsletterCheckbox().check();
    await this.loc.specialOffersChkbox().check();
    await this.fill(this.loc.firstNameField(),  data.firstName,  'First Name');
    await this.fill(this.loc.lastNameField(),   data.lastName,   'Last Name');
    await this.fill(this.loc.companyField(),    data.company,    'Company');
    await this.fill(this.loc.addressField(),    data.address,    'Address');
    await this.fill(this.loc.stateField(),      data.state,      'State');
    await this.fill(this.loc.cityField(),       data.city,       'City');
    await this.fill(this.loc.zipcodeField(),    data.zipcode,    'Zipcode');
    await this.fill(this.loc.mobileNumberField(),data.mobile,    'Mobile');
    Logger.info('Account creation form filled ✓');
  }

  async clickCreateAccount(): Promise<void> {
    await this.click(this.loc.createAccountButton(), 'Create Account');
  }

  async verifyAccountCreated(): Promise<void> {
    await expect(this.loc.accountCreatedText()).toBeVisible({ timeout: 20_000 });
    Logger.info('Account Created ✓');
  }

  async clickContinue(): Promise<void> {
    await this.click(this.loc.continueButton(), 'Continue');
  }

  // ─── Products ──────────────────────────────────────────────────────────────
  async clickProducts(): Promise<void> {
    await this.click(this.loc.productsNavLink(), 'Products');
  }

  async verifyAllProductsHeading(): Promise<void> {
    await expect(this.loc.allProductsHeading()).toBeVisible({ timeout: 15_000 });
  }

  async searchProduct(name: string): Promise<void> {
    await this.fill(this.loc.searchProductField(), name, 'Search Product');
    await this.click(this.loc.searchSubmitButton(), 'Search Submit');
    Logger.info(`Searched: ${name}`);
  }

  async clickViewFirstProduct(): Promise<void> {
    await this.click(this.loc.viewProductFirst(), 'View Product (first)');
  }

  async getProductName(): Promise<string> {
    return this.getText(this.loc.productName());
  }

  async getProductPrice(): Promise<string> {
    return this.getText(this.loc.productPrice());
  }

  async setQuantity(qty: string): Promise<void> {
    await this.loc.quantityField().fill(qty);
  }

  async clickAddToCart(): Promise<void> {
    await this.click(this.loc.addToCartButton(), 'Add to Cart');
  }

  async clickContinueShopping(): Promise<void> {
    await this.click(this.loc.continueShoppingBtn(), 'Continue Shopping');
  }

  // ─── Review ────────────────────────────────────────────────────────────────
  async submitReview(name: string, email: string, review: string): Promise<void> {
    await this.fill(this.loc.reviewNameField(),  name,   'Review Name');
    await this.fill(this.loc.reviewEmailField(), email,  'Review Email');
    await this.fill(this.loc.reviewTextarea(),   review, 'Review Text');
    await this.click(this.loc.submitReviewButton(), 'Submit Review');
    Logger.info('Review submitted ✓');
  }

  // ─── Category Browsing ─────────────────────────────────────────────────────
  async browseWomenDress(): Promise<void> {
    await this.click(this.loc.womenCategoryLink(), 'Women Category');
    await this.click(this.loc.womenDressLink(), 'Women Dress');
  }

  async browseMenTshirts(): Promise<void> {
    await this.click(this.loc.menCategoryLink(), 'Men Category');
    await this.click(this.loc.menTshirtsLink(), 'Men Tshirts');
  }

  async browseKidsDress(): Promise<void> {
    await this.click(this.loc.kidsCategoryLink(), 'Kids Category');
    await this.click(this.loc.kidsDressLink(), 'Kids Dress');
  }

  async browsePoloBrand(): Promise<void> {
    await this.scrollIntoView(this.loc.poloBrandLink());
    await this.click(this.loc.poloBrandLink(), 'Polo Brand');
  }

  async browseHMBrand(): Promise<void> {
    await this.scrollIntoView(this.loc.hmBrandLink());
    await this.click(this.loc.hmBrandLink(), 'H&M Brand');
  }

  // ─── Subscription ──────────────────────────────────────────────────────────
  async subscribeWithEmail(email: string): Promise<void> {
    await this.scrollToBottom();
    await this.fill(this.loc.subscriptionEmailField(), email, 'Subscription Email');
    await this.click(this.loc.subscribeButton(), 'Subscribe');
    Logger.info(`Subscribed: ${email}`);
  }

  // ─── Cart & Checkout ───────────────────────────────────────────────────────
  async clickCart(): Promise<void> {
    await this.click(this.loc.cartNavLink(), 'Cart');
  }

  async clickProceedToCheckout(): Promise<void> {
    await this.click(this.loc.proceedToCheckoutBtn(), 'Proceed To Checkout');
  }

  async enterOrderComment(comment: string): Promise<void> {
    await this.fill(this.loc.orderCommentTextbox(), comment, 'Order Comment');
  }

  async clickPlaceOrder(): Promise<void> {
    await this.click(this.loc.placeOrderButton(), 'Place Order');
  }

  // ─── Payment ───────────────────────────────────────────────────────────────
  async fillPaymentDetails(data: {
    nameOnCard: string; cardNumber: string; cvc: string;
    expiryMonth: string; expiryYear: string;
  }): Promise<void> {
    await this.fill(this.loc.nameOnCardField(),    data.nameOnCard,   'Name on Card');
    await this.fill(this.loc.cardNumberField(),    data.cardNumber,   'Card Number');
    await this.fill(this.loc.cvcField(),           data.cvc,          'CVC');
    await this.fill(this.loc.expirationMonthFld(), data.expiryMonth,  'Expiry Month');
    await this.fill(this.loc.expirationYearFld(),  data.expiryYear,   'Expiry Year');
  }

  async clickPayAndConfirm(): Promise<void> {
    await this.click(this.loc.payAndConfirmBtn(), 'Pay and Confirm');
  }

  async verifyOrderPlaced(): Promise<void> {
    await expect(this.loc.orderPlacedHeading()).toBeVisible({ timeout: 20_000 });
    Logger.info('Order Placed ✓');
  }

  async clickDownloadInvoice(): Promise<void> {
    await this.click(this.loc.downloadInvoiceLink(), 'Download Invoice');
  }

  // ─── Contact Us ────────────────────────────────────────────────────────────
  async goToContactUs(): Promise<void> {
    await this.click(this.loc.contactUsNavLink(), 'Contact Us');
  }

  async fillAndSubmitContactForm(data: {
    name: string; email: string; subject: string; message: string;
  }): Promise<void> {
    await this.fill(this.loc.contactNameField(),    data.name,    'Contact Name');
    await this.fill(this.loc.contactEmailField(),   data.email,   'Contact Email');
    await this.fill(this.loc.contactSubjectField(), data.subject, 'Contact Subject');
    await this.fill(this.loc.contactMessageField(), data.message, 'Contact Message');
    this.page.once('dialog', (d) => d.accept());
    await this.click(this.loc.contactSubmitButton(), 'Contact Submit');
    Logger.info('Contact form submitted ✓');
  }

  async verifyContactSuccess(): Promise<void> {
    await expect(this.loc.successMessage()).toBeVisible({ timeout: 15_000 });
  }

  // ─── Logout ────────────────────────────────────────────────────────────────
  async logout(): Promise<void> {
    await this.click(this.loc.logoutLink(), 'Logout');
    Logger.info('Logged out ✓');
  }

  async verifyLoginPage(): Promise<void> {
    await expect(this.loc.loginToAccountText()).toBeVisible({ timeout: 15_000 });
  }
}
