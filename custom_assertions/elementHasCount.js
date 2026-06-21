// Custom assertion: an element's text equals an expected count
exports.assertion = function elementHasCount(selector, expected) {
  this.message = `Testing if element <${selector}> has count "${expected}"`;
  this.expected = String(expected);
  this.pass = (value) => value === this.expected;
  this.value = (result) => (result && result.value ? result.value.trim() : '');
  this.command = (cb) => this.api.getText(selector, cb);
};
