/**
 * The default `nx e2e customer-portal-e2e` run targets `customer-portal`
 * in mock mode (VITE_USE_MOCKS unset/true) - see AuthProvider's `mockUser`
 * wiring in main.tsx. That means the app is already "signed in" as
 * libs/sample-data's first customer the instant it loads, so this spec
 * exercises the dashboard directly rather than a login form that mock
 * mode intentionally skips (see LoginPage.tsx's comment on why).
 */
describe('Dashboard', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('greets the signed-in customer and lists their accounts', () => {
    cy.contains('h1', 'Welcome back').should('be.visible');
    cy.get('.wgb-dashboard-grid .wgb-card').should('have.length.greaterThan', 0);
  });

  it('shows recent activity for the primary account', () => {
    cy.contains('h3', 'Recent activity').should('be.visible');
  });

  // Chapter 9's capstone feature: rename an account nickname in place and
  // see it persist without a page reload.
  it('lets the customer rename an account nickname inline', () => {
    cy.get('.wgb-dashboard-grid .wgb-card')
      .first()
      .within(() => {
        cy.get('.wgb-account-nickname-editor__trigger').click();
        cy.get('.wgb-account-nickname-editor input').clear().type('Rainy Day Fund');
        cy.contains('button', 'Save').click();
      });

    // The trigger re-renders showing the new nickname once the mock write
    // resolves (250ms simulated latency - see accounts.api.ts's delay()).
    cy.get('.wgb-dashboard-grid .wgb-card')
      .first()
      .find('.wgb-account-nickname-editor__trigger')
      .should('contain.text', 'Rainy Day Fund');
  });

  it('lets the customer cancel a rename without saving', () => {
    cy.get('.wgb-dashboard-grid .wgb-card')
      .eq(1)
      .within(() => {
        cy.get('.wgb-account-nickname-editor__trigger')
          .invoke('text')
          .then((originalLabel) => {
            cy.get('.wgb-account-nickname-editor__trigger').click();
            cy.get('.wgb-account-nickname-editor input').clear().type('Should not save');
            cy.contains('button', 'Cancel').click();
            cy.get('.wgb-account-nickname-editor__trigger').should('contain.text', originalLabel.trim());
          });
      });
  });
});
