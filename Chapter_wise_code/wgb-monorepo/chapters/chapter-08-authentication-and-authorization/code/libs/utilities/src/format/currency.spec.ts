import { formatCurrency, formatTransactionAmount } from './currency';

describe('formatCurrency', () => {
  it('formats US minor units as dollars', () => {
    expect(formatCurrency(250_00, 'us')).toBe('$250.00');
  });

  it('formats EU minor units as euros', () => {
    expect(formatCurrency(99_99, 'eu')).toContain('99.99');
  });
});

describe('formatTransactionAmount', () => {
  it('prefixes debits with a minus sign', () => {
    expect(formatTransactionAmount(250_00, 'debit')).toBe('-$250.00');
  });

  it('prefixes credits with a plus sign', () => {
    expect(formatTransactionAmount(500_00, 'credit')).toBe('+$500.00');
  });

  it('ignores the sign of the raw amount - direction comes from `type`', () => {
    expect(formatTransactionAmount(-250_00, 'debit')).toBe('-$250.00');
  });
});
