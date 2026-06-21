// Nightwatch global hooks and test-wide settings
module.exports = {
  // Wait up to 10s for elements by default
  waitForConditionTimeout: 10000,
  asyncHookTimeout: 30000,

  before(done) {
    this.startedAt = Date.now();
    done();
  },

  after(done) {
    done();
  },

  beforeEach(browser, done) {
    browser.resizeWindow(1280, 800, () => done());
  },

  afterEach(browser, done) {
    done();
  },
};
