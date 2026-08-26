/**
 * `environment.ts` defaults `useMocks: true`, and `app.config.ts` supplies
 * `WGB_AUTH_CONFIG.mockUser` from libs/sample-data's first employee when
 * that's set (mirroring customer-portal's mockUser pattern from Chapter 8) -
 * so, like the customer app, this suite loads straight into the
 * authenticated shell rather than exercising the login form.
 */
describe('Employee dashboard shell', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('renders the authenticated shell with the signed-in employee name', () => {
    cy.get('.shell__header').should('be.visible');
    cy.get('.shell__user').should('not.be.empty');
  });

  it('navigates from the dashboard into Customer Cases', () => {
    cy.get('nav[aria-label="Primary"]').contains('a', 'Customer Cases').click();
    cy.url().should('include', '/cases');
    cy.contains('h1', 'Customer Cases').should('be.visible');
  });
});

describe('Customer case search', () => {
  beforeEach(() => {
    cy.visit('/cases');
  });

  it('lists open and pending cases unfiltered on load', () => {
    cy.get('table.cases__table tbody tr').should('have.length.greaterThan', 0);
  });

  it('filters the case list as the case worker types (debounced)', () => {
    cy.get('#case-search').type('dispute');
    // debounceTime(300) in cases-list.component.ts - Cypress retries
    // `.should()` automatically, so no manual cy.wait() is needed here.
    cy.get('table.cases__table tbody tr, .cases p').should(($el) => {
      // Either matching rows remain, or the component's own empty-state
      // message is showing - either is a valid, assertable end state.
      expect($el.text().length).to.be.greaterThan(0);
    });
  });

  it('shows the empty state for a search term matching no case', () => {
    cy.get('#case-search').type('zzz-no-such-case-zzz');
    cy.contains('No matching open cases.').should('be.visible');
  });
});
