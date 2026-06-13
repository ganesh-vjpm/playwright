import { ExcelReader } from './ExcelReader';

const reader = new ExcelReader();

// ─── TC_067: DemoQA ──────────────────────────────────────────────────────────
export interface DemoQATestData {
  url: string;
  expected_text: string;
  full_name: string;
  email: string;
  current_address: string;
  permanent_address: string;
  expected_text_2: string;
  expected_text_3: string;
  first_name: string;
  last_name: string;
  email_2: string;
  age: string;
  salary: string;
  department: string;
  email_3: string;
  expected_text_4: string;
  expected_text_5: string;
  expected_text_6: string;
  expected_text_7: string;
  expected_text_8: string;
  expected_text_9: string;
  expected_text_10: string;
  expected_text_11: string;
  expected_text_12: string;
  expected_text_13: string;
  expected_text_14: string;
  date: string;
  year: string;
  slider_value: string;
  expected_text_15: string;
  expected_text_16: string;
  expected_text_17: string;
  expected_text_18: string;
  expected_text_19: string;
  state: string;
  tab_index: string;
  tab_index2: string;
}

export function getDemoQATestData(): DemoQATestData {
  const row = reader.getByDatasetName('Test Data - TC_067');
  return {
    url:              row['url']              || 'https://demoqa.com',
    expected_text:    row['expected_text']    || 'Text Box',
    full_name:        row['full_name']        || 'Ganesh',
    email:            row['email']            || 'abc@gmail.com',
    current_address:  row['current_address']  || 'banglore',
    permanent_address:row['permanent_address']|| 'india',
    expected_text_2:  row['expected_text_2']  || 'Name:Ganesh',
    expected_text_3:  row['expected_text_3']  || 'You have selected',
    first_name:       row['first_name']       || 'gana',
    last_name:        row['last_name']        || 'reddy',
    email_2:          row['email_2']          || 'ab@faas',
    age:              row['age']              || '21',
    salary:           row['salary']           || '23000',
    department:       row['department']       || 'QA',
    email_3:          row['email_3']          || 'ab@gmail.com',
    expected_text_4:  row['expected_text_4']  || 'You have done a double click',
    expected_text_5:  row['expected_text_5']  || 'You have done a right click',
    expected_text_6:  row['expected_text_6']  || 'You have done a dynamic click',
    expected_text_7:  row['expected_text_7']  || 'Links',
    expected_text_8:  row['expected_text_8']  || 'Link has responded with staus 201',
    expected_text_9:  row['expected_text_9']  || 'Broken Links - Images',
    expected_text_10: row['expected_text_10'] || 'This is a sample page',
    expected_text_11: row['expected_text_11'] || 'Knowledge increases by sharing',
    expected_text_12: row['expected_text_12'] || 'Nested Frames',
    expected_text_13: row['expected_text_13'] || 'Child Iframe',
    expected_text_14: row['expected_text_14'] || 'Sample Nested Iframe page',
    date:             row['date']             || '0',
    year:             row['year']             || '2001',
    slider_value:     row['slider_value']     || '76',
    expected_text_15: row['expected_text_15'] || 'Tabs',
    expected_text_16: row['expected_text_16'] || 'Contrary to popular belief',
    expected_text_17: row['expected_text_17'] || 'Use',
    expected_text_18: row['expected_text_18'] || 'It is a long established fact',
    expected_text_19: row['expected_text_19'] || 'Book Store Application',
    state:            row['state']            || 'disabled',
    tab_index:        row['tab_index']        || '1',
    tab_index2:       row['tab_index2']       || '1',
  };
}

// ─── TC_065: GlobalSQA ───────────────────────────────────────────────────────
export interface GlobalSQATestData {
  url: string;
  username: string;
  welcome_message: string;
}

export function getGlobalSQATestData(): GlobalSQATestData {
  const row = reader.getByDatasetName('Test Data - TC_032');
  return {
    url:             row['url']             || 'https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login',
    username:        row['username']        || 'Hermoine Granger',
    welcome_message: row['welcome_message'] || 'Welcome Hermoine Granger !!',
  };
}

// ─── TC_068: OrangeHRM ───────────────────────────────────────────────────────
export interface OrangeHRMTestData {
  url: string;
  invalid_username: string;
  invalid_password: string;
  expected_state: string;
  loop_count: number;
  max_count: number;
  valid_username: string;
  valid_password: string;
  expected_state_2: string;
}

export function getOrangeHRMTestData(): OrangeHRMTestData {
  const row = reader.getByDatasetName('Test Data - TC_068');
  return {
    url:              row['url']              || 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    invalid_username: row['invalid_username'] || 'invalid_user',
    invalid_password: row['invalid_password'] || 'invalid_pass',
    expected_state:   row['expected_state']   || 'Invalid credentials',
    loop_count:       parseInt(row['loop_count']  || '0'),
    max_count:        parseInt(row['max_count']   || '5'),
    valid_username:   row['valid_username']   || 'Admin',
    valid_password:   row['valid_password']   || 'admin123',
    expected_state_2: row['expected_state_2'] || 'visible',
  };
}

// ─── TC_066: AutomationExercise ──────────────────────────────────────────────
export interface AutomationExerciseTestData {
  url: string;
  name_field_in_new_user_signup: string;
  email_address_field_in_new_user_signup: string;
  password_field: string;
  dob_day_dropdown: string;
  dob_month_dropdown: string;
  dob_year_dropdown: string;
  first_name_field: string;
  last_name_field: string;
  company_field: string;
  address_field: string;
  state_field: string;
  city_field: string;
  zipcode_field: string;
  mobile_number_field: string;
  search_product_field: string;
  quantity_spinbutton: string;
  search_product_field_2: string;
  your_name_field: string;
  email_address_field: string;
  add_review_here_textarea: string;
  subscription_email_field_in_footer: string;
  order_comment_textbox: string;
  name_on_card_field: string;
  card_number_field: string;
  cvc_field: string;
  expiration_month_field: string;
  expiration_year_field: string;
  name_field: string;
  email_field: string;
  subject_field: string;
  message_field: string;
}

export function getAutomationExerciseTestData(): AutomationExerciseTestData {
  const row = reader.getByDatasetName('Test Data - TC_098');
  const ts  = Date.now();
  return {
    url:                                    row['url']                                    || 'https://automationexercise.com',
    name_field_in_new_user_signup:          row['name_field_in_new_user_signup']          || 'Test User',
    email_address_field_in_new_user_signup: row['email_address_field_in_new_user_signup'] || `testuser${ts}@mailinator.com`,
    password_field:                         row['password_field']                         || 'Test@12345',
    dob_day_dropdown:                       row['dob_day_dropdown']                       || '15',
    dob_month_dropdown:                     row['dob_month_dropdown']                     || 'May',
    dob_year_dropdown:                      row['dob_year_dropdown']                      || '1998',
    first_name_field:                       row['first_name_field']                       || 'Ganesh',
    last_name_field:                        row['last_name_field']                        || 'Kumar',
    company_field:                          row['company_field']                          || 'TestCompany',
    address_field:                          row['address_field']                          || '123 MG Road',
    state_field:                            row['state_field']                            || 'Karnataka',
    city_field:                             row['city_field']                             || 'Bangalore',
    zipcode_field:                          row['zipcode_field']                          || '560066',
    mobile_number_field:                    row['mobile_number_field']                    || '9876543210',
    search_product_field:                   row['search_product_field']                   || 'Top',
    quantity_spinbutton:                    row['quantity_spinbutton']                    || '2',
    search_product_field_2:                 row['search_product_field_2']                 || 'Dress',
    your_name_field:                        row['your_name_field']                        || 'Ganesh Kumar',
    email_address_field:                    row['email_address_field']                    || `review${ts}@mailinator.com`,
    add_review_here_textarea:               row['add_review_here_textarea']               || 'Great product!',
    subscription_email_field_in_footer:     row['subscription_email_field_in_footer']     || `sub${ts}@mailinator.com`,
    order_comment_textbox:                  row['order_comment_textbox']                  || 'Automation E2E Order',
    name_on_card_field:                     row['name_on_card_field']                     || 'Ganesh Kumar',
    card_number_field:                      row['card_number_field']                      || '4111111111111111',
    cvc_field:                              row['cvc_field']                              || '123',
    expiration_month_field:                 row['expiration_month_field']                 || '12',
    expiration_year_field:                  row['expiration_year_field']                  || '2030',
    name_field:                             row['name_field']                             || 'Ganesh Kumar',
    email_field:                            row['email_field']                            || `contact${ts}@mailinator.com`,
    subject_field:                          row['subject_field']                          || 'Automation Testing Query',
    message_field:                          row['message_field']                          || 'This is an automated test message',
  };
}
