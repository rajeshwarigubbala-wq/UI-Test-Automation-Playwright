// Fictional test data. Nothing here is real, and the app sends nothing anywhere.
const VALID_USER = {
  fullName: 'Asha Rao',
  email: 'asha.rao@example.com',
  password: 'Study2026',
  confirmPassword: 'Study2026',
  phone: '9876500001', // fictional: 10 digits starting with 9
  dob: '2004-05-17', // an adult on any test day
  terms: true,
};

const PRODUCTS = {
  P1: { name: 'Spiral notebooks (pack of 3)', price: 180 },
  P2: { name: 'LED desk lamp', price: 1299 },
  P3: { name: 'Steel water bottle', price: 349 },
  P4: { name: 'Scientific calculator', price: 649 },
};

// A fixed "today" for the age tests (R6): use it with page.clock.setFixedTime() before page.goto().
const FIXED_TODAY = new Date('2026-12-07T10:00:00+05:30');

module.exports = { VALID_USER, PRODUCTS, FIXED_TODAY };
