/**
 * Lightweight, dependency-free validators. WGB deliberately keeps this
 * framework-agnostic (no Zod/Yup dependency here) so both the React forms in
 * Chapter 6 and the NestJS DTOs in Chapter 7 can share the exact same rule -
 * one definition of "what is a valid WGB account number" instead of two.
 */

/** WGB account numbers: 10 digits, first digit is a non-zero region code. */
const ACCOUNT_NUMBER_PATTERN = /^[1-9]\d{9}$/;

export function isValidAccountNumber(value: string): boolean {
  return ACCOUNT_NUMBER_PATTERN.test(value.trim());
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export interface TransferAmountValidationResult {
  valid: boolean;
  reason?: 'too-small' | 'too-large' | 'not-a-number';
}

/**
 * Guards against the classic "amount as a raw float from a form input"
 * mistake. Anything that touches money in WGB goes through this before it
 * is converted to minor units and sent to the BFF.
 */
export function validateTransferAmount(
  rawValue: string,
  { min = 0.01, max = 25000 }: { min?: number; max?: number } = {},
): TransferAmountValidationResult {
  const amount = Number(rawValue);

  if (Number.isNaN(amount)) {
    return { valid: false, reason: 'not-a-number' };
  }
  if (amount < min) {
    return { valid: false, reason: 'too-small' };
  }
  if (amount > max) {
    return { valid: false, reason: 'too-large' };
  }
  return { valid: true };
}
