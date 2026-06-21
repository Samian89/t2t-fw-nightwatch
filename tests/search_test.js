// Home page search behaviour (BDD-style export)
module.exports = {
  '@tags': ['smoke', 'search'],

  before(browser) {
    this.home = browser.page.home();
  },

  'home page loads with a visible search box': function () {
    this.home
      .navigate()
      .waitForElementVisible('@searchBox')
      .assert.visible('@navBar');
  },

  'searching for a term navigates to results': function (browser) {
    this.home.search('nightwatch');
    browser.waitForElementVisible('.search-results');
    browser.assert.urlContains('q=nightwatch');
    browser.assert.textContains('.results-summary', 'results for "nightwatch"');
  },

  'empty search keeps the user on the home page': function (browser) {
    this.home.click('@searchButton');
    browser.assert.urlContains('/');
    browser.expect.element('.search-results').to.not.be.present;
  },

  after(browser) {
    browser.end();
  },
};
