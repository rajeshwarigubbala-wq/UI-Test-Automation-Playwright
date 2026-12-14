
const { test, expect } = require('@playwright/test');
const { CartPage } = require('../pages/CartPage');
const { APP_URL } = require('../support/app');

test.describe('Cart and checkout', () => {
  let cart;

  test.beforeEach(async ({ page }) => {
    await page.goto(APP_URL);
    cart = new CartPage(page);
  });

  test('R10: adding a product puts one unit in the cart', async () => {
    await cart.add('P1');
    await expect(cart.rows).toHaveCount(1);
    await expect(cart.quantity('P1')).toHaveValue('1');
    await expect(cart.emptyMessage).toBeHidden();
  });

  test('R10: adding two units updates quantity', async () => {
    await cart.add('P1', 2);
    await expect(cart.quantity('P1')).toHaveValue('2');
  });

  test('R10: adding P2 puts it in the cart', async () => {
    await cart.add('P2');
    await expect(cart.row('P2')).toBeVisible();
  });

  test('R13 and R15: one notebook pack costs 180 plus 49 delivery', async () => {
    await cart.add('P1');
    await expect(cart.subtotal).toHaveText('180');
    await expect(cart.delivery).toHaveText('49');
    await expect(cart.total).toHaveText('229');
  });

  test('R12: Remove removes only that product', async () => {
    await cart.add('P1');
    await cart.add('P2');
    await cart.remove('P1');
    await expect(cart.row('P1')).toHaveCount(0);
    await expect(cart.row('P2')).toBeVisible();
  });

  test.fixme('R11: quantity 11 is rejected', async () => {});
  test.fixme('R11: a blank quantity is rejected', async () => {});
  test.fixme('R14: STUDENT10 gives 10% off, once per order', async () => {});
  test.fixme('R14: student10 in small letters also works', async () => {});
  test.fixme('R16: amounts show at most 2 decimal places', async () => {});
  test.fixme('R17: Place order is disabled when the cart is empty', async () => {});
  test.fixme('R17: a double click creates exactly one order (use page.clock)', async () => {});
});
