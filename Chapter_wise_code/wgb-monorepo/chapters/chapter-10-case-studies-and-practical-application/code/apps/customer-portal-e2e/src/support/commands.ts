/// <reference types="cypress" />

/**
 * `cy.navTo('Transfer')` clicks the matching link in the primary nav
 * (`AppLayout`'s `<nav aria-label="Primary">`). One small helper, kept
 * local to this suite rather than pulling in @testing-library/cypress for
 * a single use case.
 */
Cypress.Commands.add('navTo', (label: string) => {
  cy.get('nav[aria-label="Primary"]').contains('a', label).click();
});

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      navTo(label: string): Chainable<JQuery<HTMLElement>>;
    }
  }
}

export {};
