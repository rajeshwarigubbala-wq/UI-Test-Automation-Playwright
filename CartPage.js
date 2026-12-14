// Page object for the shop, the cart, the discount code, the totals and the orders.
class CartPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.emptyMessage = page.getByTestId('cart-empty');
    this.rows = page.getByTestId('cart-items').getByRole('listitem');
    this.discountCode = page.getByTestId('discount-code');
    this.applyButton = page.getByTestId('apply-discount');
    this.discountMessage = page.getByTestId('discount-message');
    this.subtotal = page.getByTestId('subtotal');
    this.discount = page.getByTestId('discount');
    this.delivery = page.getByTestId('delivery');
    this.total = page.getByTestId('total');
    this.placeOrderButton = page.getByTestId('place-order');
    this.orders = page.getByTestId('order');
  }

  /** Clicks "Add to cart" on a product (P1 to P4), once or more. */
  async add(productId, times = 1) {
    for (let i = 0; i < times; i++) {
      await this.page.getByTestId(`add-${productId}`).click();
    }
  }

  row(productId) {
    return this.page.getByTestId(`cart-row-${productId}`);
  }

  quantity(productId) {
    return this.page.getByTestId(`qty-${productId}`);
  }

  /** Types a quantity and leaves the field: the app recalculates on "change", which fires when the field loses focus. */
  async setQuantity(productId, value) {
    const field = this.quantity(productId);
    await field.fill(String(value));
    await field.blur();
  }

  async remove(productId) {
    await this.page.getByTestId(`remove-${productId}`).click();
  }

  async applyCode(code) {
    await this.discountCode.fill(code);
    await this.applyButton.click();
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }
}

module.exports = { CartPage };
