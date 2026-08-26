import { isValidAccountNumber, isValidEmail, validateTransferAmount } from './account-validation';

describe('isValidAccountNumber', () => {
  it('accepts a 10-digit, non-zero-leading number', () => {
    expect(isValidAccountNumber('1234567890')).toBe(true);
  });

  it('rejects numbers that are too short', () => {
    expect(isValidAccountNumber('123')).toBe(false);
  });

  it('rejects a leading zero', () => {
    expect(isValidAccountNumber('0123456789')).toBe(false);
  });
});

describe('isValidEmail', () => {
  it('accepts a well-formed address', () => {
    expect(isValidEmail('maria.alvarez@example.com')).toBe(true);
  });

  it('rejects a missing @', () => {
    expect(isValidEmail('not-an-email')).toBe(false);
  });
});

describe('validateTransferAmount', () => {
  it('accepts an amount within range', () => {
    expect(validateTransferAmount('100')).toEqual({ valid: true });
  });

  it('rejects non-numeric input', () => {
    expect(validateTransferAmount('abc')).toEqual({ valid: false, reason: 'not-a-number' });
  });

  it('rejects amounts below the minimum', () => {
    expect(validateTransferAmount('0')).toEqual({ valid: false, reason: 'too-small' });
  });

  it('rejects amounts above the configured maximum', () => {
    expect(validateTransferAmount('999999', { max: 25000 })).toEqual({
      valid: false,
      reason: 'too-large',
    });
  });
});
