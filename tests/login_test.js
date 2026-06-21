// Authentication flow tests using the login page object
describe('Login', function () {
  let loginPage;

  beforeEach(function (browser) {
    loginPage = browser.page.login();
    loginPage.navigate();
  });

  it('shows the login form fields', function () {
    loginPage
      .waitForElementVisible('@emailInput')
      .assert.visible('@passwordInput')
      .assert.visible('@submitButton');
  });

  it('rejects invalid credentials with an error message', function () {
    loginPage
      .loginWith('wrong@example.com', 'badpass')
      .waitForElementVisible('@errorMessage')
      .assert.textContains('@errorMessage', 'Invalid email or password');
  });

  it('logs in a valid user and shows the welcome banner', function (browser) {
    loginPage
      .loginWith(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD)
      .waitForElementVisible('@welcomeBanner')
      .assert.textContains('@welcomeBanner', 'Welcome');
    browser.assert.urlContains('/dashboard');
  });

  afterEach(function (browser, done) {
    browser.end(() => done());
  });
});
