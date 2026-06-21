// Custom command: log in via the UI using env credentials
module.exports = class LoginAsUser {
  command(email, password) {
    const browser = this.api;
    const loginPage = browser.page.login();
    loginPage
      .navigate()
      .loginWith(
        email || process.env.TEST_USER_EMAIL,
        password || process.env.TEST_USER_PASSWORD,
      )
      .waitForElementVisible('@welcomeBanner');
    return browser;
  }
};
