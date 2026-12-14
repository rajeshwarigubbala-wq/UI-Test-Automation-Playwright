// Page object for the sign-up form. Tests talk to this class, not to selectors,
// so when a selector changes you fix it in one place.
class SignupPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.fullName = page.getByTestId('full-name');
    this.email = page.getByTestId('email');
    this.password = page.getByTestId('password');
    this.confirmPassword = page.getByTestId('confirm-password');
    this.phone = page.getByTestId('phone');
    this.dob = page.getByTestId('dob');
    this.terms = page.getByTestId('terms');
    this.submit = page.getByTestId('signup-submit');
    this.errors = page.getByTestId('signup-errors').getByRole('listitem');
    this.success = page.getByTestId('signup-success');
  }

  /** Fills only the fields you pass, for example { ...VALID_USER, email: 'asha@mail' }. */
  async fill(user) {
    for (const field of ['fullName', 'email', 'password', 'confirmPassword', 'phone']) {
      if (user[field] !== undefined) await this[field].fill(user[field]);
    }
    if (user.dob !== undefined) await this.dob.fill(user.dob); // yyyy-mm-dd
    if (user.terms) await this.terms.check();
  }

  async signUp(user) {
    await this.fill(user);
    await this.submit.click();
  }
}

module.exports = { SignupPage };
