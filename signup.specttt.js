const { test, expect } = require('@playwright/test');
const { SignupPage } = require('../pages/SignupPage');
const { APP_URL } = require('../support/app');
const { VALID_USER } = require('../support/data');

test.describe('Sign-up', () => {
  /** @type {SignupPage} */
  let signup;

  test.beforeEach(async ({ page }) => {
    await page.goto(APP_URL); // a fresh page resets the app
    signup = new SignupPage(page);
  });

  test('R1: a one-character name is rejected', async () => {
    await signup.signUp({ ...VALID_USER, fullName: 'A' });
    await expect(signup.errors).toHaveText(['Name must be 2 to 50 characters.']);
    await expect(signup.success).toBeHidden();
  });

  test('R8: a valid sign-up welcomes the user by first name [BUG-01]', async () => {
    await signup.signUp(VALID_USER);
    await expect(signup.errors).toHaveCount(0);
    await expect(signup.success).toContainText('Welcome, Asha.');
  });

  // TODO: turn these into real tests (delete ".fixme" when a test is ready). Suggestions, not a limit.
   test('R2: an email without a dot in the domain is rejected [BUG-02]', async () => {
  await signup.signUp({ ...VALID_USER, email: 'asha@gmail' });
  await expect(signup.success).toBeHidden();
});
  test.fixme('R3: a password without a number is rejected', async () => {});
  test.fixme('R3: a 7-character password is rejected', async () => {});
  test.fixme('R4: confirm password must match capital letters exactly', async () => {});
  test.fixme('R5: a mobile number starting with 5 is rejected', async () => {});
  test.fixme('R6: someone who turns 16 tomorrow is rejected (fix "today" with page.clock)', async () => {});
  test.fixme('R7: sign-up without ticking the terms box is rejected', async () => {});
});
