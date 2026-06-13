import { Page } from '@playwright/test';

/**
 * DemoQALocators — all Playwright locators for https://demoqa.com
 * Sourced directly from the "Objects" sheet → Attribute: playwright column.
 * Each locator is a factory function that receives the Page instance.
 */
export class DemoQALocators {
  constructor(private page: Page) {}

  // ─── Home Page ───────────────────────────────────────────────────────────────
  elementsLink         = () => this.page.getByRole('link', { name: 'Elements' });
  elementsCard         = () => this.page.getByText('Elements').first();

  // ─── Text Box Page ───────────────────────────────────────────────────────────
  textBoxLink          = () => this.page.getByRole('link', { name: 'Text Box' });
  pageHeading          = () => this.page.locator('h1.text-center');
  fullNameField        = () => this.page.getByRole('textbox', { name: 'Full Name' });
  emailField           = () => this.page.getByRole('textbox', { name: 'name@example.com' });
  currentAddressField  = () => this.page.getByRole('textbox', { name: 'Current Address' });
  permanentAddressField= () => this.page.locator('#permanentAddress');
  submitButton         = () => this.page.getByRole('button', { name: 'Submit' });
  nameOutput           = () => this.page.locator('#name');
  emailOutputText      = () => this.page.locator('#email');

  // ─── Checkbox Page ───────────────────────────────────────────────────────────
  checkBoxLink         = () => this.page.getByRole('link', { name: 'Check Box' });
  treeSwitcher         = () => this.page.locator('.rc-tree-switcher').first();
  checkBoxHeading      = () => this.page.getByRole('heading', { name: 'Check Box' });
  selectHomeCheckbox   = () => this.page.getByRole('checkbox', { name: 'Select Home' });
  selectDocsCheckbox   = () => this.page.getByRole('checkbox', { name: 'Select Documents' });
  resultText           = () => this.page.locator('#result');
  treeNodeSwitcher     = () => this.page.locator('.rc-tree-treenode.rc-tree-treenode-switcher-close.rc-tree-treenode-checkbox-checked.rc-tree-treenode-leaf-last > .rc-tree-switcher');
  selectWordFileCheckbox=() => this.page.getByRole('checkbox', { name: 'Select Word File.doc' });
  selectWorkSpaceCheckbox=()=> this.page.getByRole('checkbox', { name: 'Select WorkSpace' });
  treeSwitcherToggle   = () => this.page.locator('.rc-tree-switcher.rc-tree-switcher_close').first();
  selectNotesCheckbox  = () => this.page.getByRole('checkbox', { name: 'Select Notes' });
  selectedResultText   = () => this.page.getByText('You have selected :');

  // ─── Radio Button Page ───────────────────────────────────────────────────────
  radioButtonLink      = () => this.page.getByRole('link', { name: 'Radio Button' });
  yesRadioButton       = () => this.page.getByRole('radio', { name: 'Yes' });
  impressiveRadioButton= () => this.page.getByRole('radio', { name: 'Impressive' });
  noRadioButton        = () => this.page.locator('#noRadio');
  selectedImpressiveText=()=> this.page.getByText('You have selected Impressive');

  // ─── Web Tables Page ─────────────────────────────────────────────────────────
  webTablesLink        = () => this.page.getByRole('link', { name: 'Web Tables' });
  addButton            = () => this.page.getByRole('button', { name: 'Add' });
  firstNameField       = () => this.page.getByRole('textbox', { name: 'First Name' });
  lastNameField        = () => this.page.getByRole('textbox', { name: 'Last Name' });
  searchField          = () => this.page.locator('#searchBox');
  modalEmailField      = () => this.page.getByRole('textbox', { name: 'name@example.com' });
  ageField             = () => this.page.getByRole('textbox', { name: 'Age' });
  salaryField          = () => this.page.getByRole('textbox', { name: 'Salary' });
  departmentField      = () => this.page.getByRole('textbox', { name: 'Department' });
  webTablesBody        = () => this.page.locator('.rt-tbody');
  paginationControls   = () => this.page.getByText('FirstPreviousNextLast');

  // ─── Buttons Page ────────────────────────────────────────────────────────────
  buttonsLink          = () => this.page.getByRole('link', { name: 'Buttons' });
  doubleClickMeBtn     = () => this.page.getByRole('button', { name: 'Double Click Me' });
  rightClickMeBtn      = () => this.page.getByRole('button', { name: 'Right Click Me' });
  clickMeBtn           = () => this.page.getByRole('button', { name: 'Click Me', exact: true });
  doubleClickMessage   = () => this.page.locator('#doubleClickMessage');
  rightClickMessage    = () => this.page.locator('#rightClickMessage');
  dynamicClickMessage  = () => this.page.locator('#dynamicClickMessage');

  // ─── Upload & Download ───────────────────────────────────────────────────────
  uploadDownloadLink   = () => this.page.getByRole('link', { name: 'Upload and Download' });
  chooseFileButton     = () => this.page.locator('#uploadFile');
  uploadedFilePath     = () => this.page.locator('#uploadedFilePath');
  downloadButton       = () => this.page.locator('#downloadButton');

  // ─── Links Page ──────────────────────────────────────────────────────────────
  linksListItem        = () => this.page.getByRole('link', { name: 'Links', exact: true });
  homeLink             = () => this.page.getByRole('link', { name: 'Home', exact: true });
  createdLink          = () => this.page.getByRole('link', { name: 'Created' });
  linkResponse         = () => this.page.locator('#linkResponse');
  brokenLinksLink      = () => this.page.getByRole('link', { name: 'Broken Links - Images' });

  // ─── Dynamic Properties ──────────────────────────────────────────────────────
  dynamicPropertiesLink= () => this.page.getByRole('link', { name: 'Dynamic Properties' });
  willEnable5SecBtn    = () => this.page.locator('#enableAfter');
  colorChangeBtn       = () => this.page.getByRole('button', { name: 'Color Change' });
  visibleAfter5SecBtn  = () => this.page.getByRole('button', { name: 'Visible After 5 Seconds' });

  // ─── Sidebar Menu Items ──────────────────────────────────────────────────────
  formsMenu            = () => this.page.getByText('Forms');
  alertsFrameWindowsMenu=()=> this.page.getByText('Alerts, Frame & Windows');
  widgetsMenu          = () => this.page.locator('div:nth-child(4) > .group-header > .header-wrapper');
  interactionsMenu     = () => this.page.getByText('Interactions');
  bookStoreMenu        = () => this.page.getByText('Book Store Application');

  // ─── Browser Windows Page ────────────────────────────────────────────────────
  browserWindowsLink   = () => this.page.getByRole('link', { name: 'Browser Windows' });
  newTabButton         = () => this.page.getByRole('button', { name: 'New Tab' });
  sampleHeading        = () => this.page.locator('#sampleHeading');
  newWindowButton      = () => this.page.locator('#windowButton');
  newWindowMessageBtn  = () => this.page.locator('#messageWindowButton');
  bodyLocator          = () => this.page.locator('body');

  // ─── Alerts Page ─────────────────────────────────────────────────────────────
  alertsLink           = () => this.page.getByRole('link', { name: 'Alerts' });
  alertButton          = () => this.page.locator('#alertButton');
  timerAlertButton     = () => this.page.locator('#timerAlertButton');
  promptButton         = () => this.page.locator('#promtButton');

  // ─── Frames Page ─────────────────────────────────────────────────────────────
  framesLink           = () => this.page.getByRole('link', { name: 'Frames', exact: true });
  nestedFramesLink     = () => this.page.getByRole('link', { name: 'Nested Frames' });
  nestedFramesHeading  = () => this.page.getByRole('heading', { name: 'Nested Frames' });
  frame2InnerHeading   = () => this.page.frameLocator('#frame2').getByRole('heading', { name: 'This is a sample page' });
  nestedChildIframe    = () => this.page.frameLocator('#frame1').frameLocator('iframe').getByText('Child Iframe');
  framesWrapper        = () => this.page.locator('#framesWrapper').first();

  // ─── Date Picker Page ────────────────────────────────────────────────────────
  datePicker           = () => this.page.locator('#datePickerMonthYearInput');
  yearDropdown         = () => this.page.locator('#datePickerMonthYear select').nth(1);
  jan25thCell          = () => this.page.getByRole('gridcell', { name: 'Choose Thursday, January 25th,' });
  dateTimePickerInput  = () => this.page.locator('#dateAndTimePickerInput');
  june2026Header       = () => this.page.getByText('June2026');
  juneButton           = () => this.page.getByRole('button', { name: 'June' });
  augustButton         = () => this.page.getByRole('button', { name: 'August' });
  year2026Button       = () => this.page.getByRole('button', { name: '2026' });
  year2031Button       = () => this.page.getByRole('button', { name: '2031' });
  fridayAug1stCell     = () => this.page.getByRole('gridcell', { name: 'Choose Friday, August 1st,' });
  time0100Option       = () => this.page.getByRole('option', { name: '01:00' });

  // ─── Slider Page ─────────────────────────────────────────────────────────────
  sliderLink           = () => this.page.getByRole('link', { name: 'Slider' });
  slider               = () => this.page.locator('#sliderContainer input[type="range"]');
  sliderValue          = () => this.page.locator('#sliderContainer .range-slider__value');

  // ─── Tabs Page ───────────────────────────────────────────────────────────────
  tabsLink             = () => this.page.getByRole('link', { name: 'Tabs' });
  tabsHeading          = () => this.page.getByRole('heading', { name: 'Tabs' });
  whatTabPanel         = () => this.page.getByRole('tabpanel', { name: 'What' });
  originTab            = () => this.page.getByRole('tab', { name: 'Origin' });
  originField          = () => this.page.locator('#demo-tabpane-origin p').first();
  useTab               = () => this.page.getByRole('tab', { name: 'Use' });
  useTabPanel          = () => this.page.locator('#demo-tabpane-use');
  moreTab              = () => this.page.locator('li').filter({ hasText: 'More' });
  paragraph            = () => this.page.locator('#demo-tabpane-use p');

  // ─── Droppable Page ──────────────────────────────────────────────────────────
  droppableLink        = () => this.page.getByRole('link', { name: 'Droppable' });
  simpleTabPanel       = () => this.page.getByRole('tabpanel', { name: 'Simple' });
}
