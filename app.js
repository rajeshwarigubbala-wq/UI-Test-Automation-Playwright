const path = require('path');
const { pathToFileURL } = require('url');

// The local copy of the app in ../app (fast, works offline).
// To test the hosted copy instead, set APP_URL (see README.md).
const APP_URL = process.env.APP_URL
  || pathToFileURL(path.join(__dirname, '..', '..', 'app', 'studykart-qa-app.html')).href;

module.exports = { APP_URL };
