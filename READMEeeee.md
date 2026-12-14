# StudyKart UI tests: Playwright (JavaScript)

## Set up (once)

Needs Node.js 20 or newer (`node -v`).

```bash
npm install
npx playwright install chromium
```

## Run

```bash
npx playwright test             # all tests, no browser window
npx playwright test --headed    # watch the browser
npx playwright test --ui        # step through tests in UI mode
npx playwright show-report      # open the HTML report of the last run
```

**First run: 3 passed, 1 failed, 15 skipped.**

- The failure is real: R8 says the welcome message uses the first name. Check it by hand, log the bug (Task 2) and keep the
  test (read `../failing-tests-that-prove-bugs.md`).
- The 15 skipped tests are TODOs marked `test.fixme`. Write them one at a time and run after each.

## What is where

| Path | What it is |
|---|---|
| `pages/SignupPage.js` | Page object for the sign-up form |
| `pages/CartPage.js` | Page object for products, cart, discount, totals and orders |
| `support/app.js` | Where the app is: the local copy in `../app` by default |
| `support/data.js` | Fictional test data and a fixed "today" for age tests |
| `tests/*.spec.js` | The tests |
| `playwright.config.js` | Chromium, 3-second assertion timeout, screenshots and traces on failure, HTML and JUnit reports |

## Testing the hosted copy

The local copy is fast and works offline. Run once against the hosted copy to show it works there too:

```bash
APP_URL=https://edvyro.in/datasets/source-materials/qa-practice-app.html npx playwright test            # macOS / Linux
$env:APP_URL="https://edvyro.in/datasets/source-materials/qa-practice-app.html"; npx playwright test    # Windows PowerShell
```
## Test Report

### Execution Summary

| Result | Count |
|---|---:|
| Passed | 3 |
| Failed | 3 |
| Skipped | 13 |
| Total | 19 |

### Known Bugs

| Bug ID | Requirement | Description | Status |
|---|---|---|---|
| BUG-01 | R8 | Welcome message displays Last Name instead of First Name. | Open |
| BUG-02 | R2 | Application accepts invalid email `asha@gmail`. | Open |
| BUG-03 | R12 | Remove button does not remove the selected product. | Open |

### Test Evidence

R8 test expected: Welcome, Asha.

Actual result: Welcome, Rao. Your account is ready.

The test was also manually verified in the browser.
### BUG-03: Remove button does not remove the selected product

- Requirement: R12
- Steps:
  1. Add product P1 to cart.
  2. Add product P2 to cart.
  3. Click Remove for P1.
- Expected: P1 should be removed and P2 should remain.
- Actual: P1 remains in the cart.
- Status: Open
- Evidence: Playwright R12 test failed at the P1 row count assertion.