describe('Primary navigation', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('moves between the lazy-loaded routes without a full page reload', () => {
    cy.navTo('Transactions');
    cy.url().should('include', '/transactions');

    cy.navTo('Offers');
    cy.url().should('include', '/offers');

    cy.navTo('Dashboard');
    cy.url().should('not.include', '/offers');
  });
});

describe('Transfer money', () => {
  beforeEach(() => {
    cy.visit('/transfer');
  });

  it('validates the destination account number before submitting', () => {
    cy.get('input[inputmode="numeric"]').type('123');
    cy.contains('button', 'Send transfer').click();
    cy.contains('Enter a valid 10-digit WGB account number.').should('be.visible');
  });

  it('submits a valid transfer and shows a confirmation number', () => {
    cy.get('input[inputmode="numeric"]').type('4001990001');
    cy.get('input[type="number"]').type('25.00');
    cy.contains('button', 'Send transfer').click();
    cy.get('[role="status"]').contains('Confirmation:').should('be.visible');
  });
});
