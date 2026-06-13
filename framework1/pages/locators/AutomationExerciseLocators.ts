import { Page } from '@playwright/test';

/**
 * AutomationExerciseLocators — Playwright locators for https://automationexercise.com
 * Source: Objects sheet TC_066 → Attribute: playwright column.
 */
export class AutomationExerciseLocators {
  constructor(private page: Page) {}

  // ─── Home ─────────────────────────────────────────────────────────────────
  homeHeading         = () => this.page.locator('.logo img').first();
  signupLoginLink     = () => this.page.getByRole('link', { name: ' Signup / Login' });
  loggedInAs          = () => this.page.getByText('Logged in as');
  logoutLink          = () => this.page.getByRole('link', { name: ' Logout' });
  productsNavLink     = () => this.page.getByRole('link', { name: ' Products' });
  cartNavLink         = () => this.page.getByRole('link', { name: ' Cart' });
  contactUsNavLink    = () => this.page.getByRole('link', { name: ' Contact us' });

  // ─── Signup / Login ───────────────────────────────────────────────────────
  nameFieldNewSignup  = () => this.page.locator('form').filter({ hasText: 'Signup' }).getByRole('textbox').first();
  emailFieldNewSignup = () => this.page.locator('form').filter({ hasText: 'Signup' }).getByRole('textbox').last();
  signupButton        = () => this.page.getByRole('button', { name: 'Signup' });

  // ─── Account Creation ─────────────────────────────────────────────────────
  mrRadioButton       = () => this.page.locator('#id_gender1');
  passwordField       = () => this.page.locator('#password');
  dobDayDropdown      = () => this.page.locator('#days');
  dobMonthDropdown    = () => this.page.locator('#months');
  dobYearDropdown     = () => this.page.locator('#years');
  newsletterCheckbox  = () => this.page.locator('#newsletter');
  specialOffersChkbox = () => this.page.locator('#optin');
  firstNameField      = () => this.page.locator('#first_name');
  lastNameField       = () => this.page.locator('#last_name');
  companyField        = () => this.page.locator('#company');
  addressField        = () => this.page.locator('#address1');
  stateField          = () => this.page.locator('#state');
  cityField           = () => this.page.locator('#city');
  zipcodeField        = () => this.page.locator('#zipcode');
  mobileNumberField   = () => this.page.locator('#mobile_number');
  createAccountButton = () => this.page.getByRole('button', { name: 'Create Account' });
  accountCreatedText  = () => this.page.getByText('ACCOUNT CREATED!');
  continueButton      = () => this.page.getByRole('link', { name: 'Continue' });

  // ─── Products ─────────────────────────────────────────────────────────────
  allProductsHeading  = () => this.page.getByRole('heading', { name: 'All Products' });
  searchProductField  = () => this.page.locator('#search_product');
  searchSubmitButton  = () => this.page.locator('#submit_search');
  searchedProductsHdr = () => this.page.getByRole('heading', { name: 'Searched Products' });
  viewProductFirst    = () => this.page.getByRole('link', { name: 'View Product' }).first();
  productName         = () => this.page.locator('.product-information h2');
  productPrice        = () => this.page.locator('.product-information span span');
  quantityField       = () => this.page.locator('#quantity');
  addToCartButton     = () => this.page.getByRole('button', { name: 'Add to cart' });
  continueShoppingBtn = () => this.page.getByRole('button', { name: 'Continue Shopping' });

  // ─── Review ───────────────────────────────────────────────────────────────
  reviewNameField     = () => this.page.locator('#name');
  reviewEmailField    = () => this.page.locator('#email');
  reviewTextarea      = () => this.page.locator('#review');
  submitReviewButton  = () => this.page.locator('#button-review');

  // ─── Categories ───────────────────────────────────────────────────────────
  womenCategoryLink   = () => this.page.getByRole('link', { name: ' Women' });
  womenDressLink      = () => this.page.locator('#Women').getByRole('link', { name: 'Dress' });
  menCategoryLink     = () => this.page.getByRole('link', { name: ' Men' });
  menTshirtsLink      = () => this.page.locator('#Men').getByRole('link', { name: 'Tshirts' });
  kidsCategoryLink    = () => this.page.getByRole('link', { name: ' Kids' });
  kidsDressLink       = () => this.page.locator('#Kids').getByRole('link', { name: 'Dress' });

  // ─── Brands ───────────────────────────────────────────────────────────────
  poloBrandLink       = () => this.page.getByRole('link', { name: 'Polo' });
  hmBrandLink         = () => this.page.getByRole('link', { name: 'H&M' });

  // ─── Footer Subscription ─────────────────────────────────────────────────
  subscriptionEmailField  = () => this.page.locator('#susbscribe_email');
  subscribeButton         = () => this.page.locator('#subscribe');

  // ─── Cart ─────────────────────────────────────────────────────────────────
  proceedToCheckoutBtn= () => this.page.getByRole('link', { name: 'Proceed To Checkout' });
  cartTotal           = () => this.page.locator('#product-3 td').nth(4);

  // ─── Checkout ─────────────────────────────────────────────────────────────
  orderCommentTextbox = () => this.page.locator('textarea[name="message"]');
  placeOrderButton    = () => this.page.getByRole('link', { name: 'Place Order' });

  // ─── Payment ──────────────────────────────────────────────────────────────
  nameOnCardField     = () => this.page.locator('[data-qa="name-on-card"]');
  cardNumberField     = () => this.page.locator('[data-qa="card-number"]');
  cvcField            = () => this.page.locator('[data-qa="cvc"]');
  expirationMonthFld  = () => this.page.locator('[data-qa="expiry-month"]');
  expirationYearFld   = () => this.page.locator('[data-qa="expiry-year"]');
  payAndConfirmBtn    = () => this.page.getByRole('button', { name: 'Pay and Confirm Order' });
  orderPlacedHeading  = () => this.page.getByText('ORDER PLACED!');
  downloadInvoiceLink = () => this.page.getByRole('link', { name: 'Download Invoice' });

  // ─── Contact Us ───────────────────────────────────────────────────────────
  contactNameField    = () => this.page.locator('[data-qa="name"]');
  contactEmailField   = () => this.page.locator('[data-qa="email"]');
  contactSubjectField = () => this.page.locator('[data-qa="subject"]');
  contactMessageField = () => this.page.locator('[data-qa="message"]');
  contactSubmitButton = () => this.page.locator('[data-qa="submit-button"]');
  successMessage      = () => this.page.getByText('Success! Your details have been submitted successfully.');

  // ─── Login Page ───────────────────────────────────────────────────────────
  loginToAccountText  = () => this.page.getByText('Login to your account');
}
