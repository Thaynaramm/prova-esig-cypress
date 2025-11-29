const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    chromeWebSecurity: false,
    pageLoadTimeout: 120000,
    defaultCommandTimeout: 30000,

    experimentalModifyObstructiveCode: false,

    setupNodeEvents(on, config) {
      // nada aqui
    }
  }
});
