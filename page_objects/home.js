// Page object for the home/landing page
module.exports = {
  url: '/',
  elements: {
    searchBox: { selector: 'input[name="q"]' },
    searchButton: { selector: 'button.search-submit' },
    navBar: { selector: 'nav.main-nav' },
    cartLink: { selector: 'a[href="/cart"]' },
    cartBadge: { selector: '.cart-count' },
  },
  commands: [
    {
      search(term) {
        return this.setValue('@searchBox', term).click('@searchButton');
      },
    },
  ],
};
