Cypress.Commands.overwrite("type", (originalFn, element, text, options) => {
  options = options || {};
  options.delay = options.delay || 120; // Delay entre preenchimento dos campos
  return originalFn(element, text, options);
});
