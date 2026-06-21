// Page object for the login page
module.exports = {
  url: '/login',
  elements: {
    emailInput: { selector: 'input[name="email"]' },
    passwordInput: { selector: 'input[name="password"]' },
    submitButton: { selector: 'button[type="submit"]' },
    errorMessage: { selector: '.alert-danger' },
    welcomeBanner: { selector: '[data-testid="welcome-banner"]' },
  },
  commands: [
    {
      loginWith(email, password) {
        return this.setValue('@emailInput', email)
          .setValue('@passwordInput', password)
          .click('@submitButton');
      },
    },
  ],
};
