// Shopping cart tests exercising a custom command + custom assertion
describe('Shopping cart', function () {
  this.tags = ['regression', 'cart'];

  before(function (browser) {
    browser.loginAsUser(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD);
  });

  it('starts with an empty cart', function (browser) {
    const home = browser.page.home();
    home.navigate();
    browser.assert.elementHasCount('.cart-count', 0);
  });

  it('adds a product and increments the cart badge', function (browser) {
    browser.url(browser.launchUrl + '/products/sku-42');
    browser.waitForElementVisible('button.add-to-cart');
    browser.click('button.add-to-cart');
    browser.waitForElementVisible('.cart-count');
    browser.assert.elementHasCount('.cart-count', 1);
  });

  it('persists the cart on the cart page', function (browser) {
    const home = browser.page.home();
    home.navigate().click('@cartLink');
    browser.waitForElementVisible('.cart-line-item');
    browser.assert.textContains('.cart-line-item .title', 'SKU-42');
    browser.expect.element('.checkout-button').to.be.enabled;
  });

  after(function (browser) {
    browser.end();
  });
});
