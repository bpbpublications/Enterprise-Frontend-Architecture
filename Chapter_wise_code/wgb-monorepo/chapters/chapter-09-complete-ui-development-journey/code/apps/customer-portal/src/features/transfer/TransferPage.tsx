import { useEffect, useState, type FormEvent } from 'react';
import { Button, Card, Select, Stack, TextField } from '@wgb/design-system';
import {
  isValidAccountNumber,
  translate,
  validateTransferAmount,
  type Locale,
} from '@wgb/utilities';
import { useAuth } from '@wgb/auth-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { loadAccounts } from '../accounts/accounts.slice';
import { submitTransfer } from './transfer.api';

const MOCK_CUSTOMER_ID = 'cus_001';

interface FormErrors {
  toAccountNumber?: string;
  amount?: string;
}

/**
 * The chapter's form-architecture example, end to end: labeled fields with
 * wired-up error states (TextField/Select), client-side validation reusing
 * the exact same rules `@wgb/utilities` will later enforce server-side in
 * Chapter 7/8 (one rule, defined once), and a confirmation message posted
 * to an `aria-live` region so screen reader users hear success without
 * focus being yanked around the page.
 */
export function TransferPage() {
  const dispatch = useAppDispatch();
  const { session } = useAuth();
  const locale: Locale = useAppSelector((state) => state.ui.locale);
  const accounts = useAppSelector((state) => state.accounts.items);

  const customerId = session?.user.id ?? MOCK_CUSTOMER_ID;
  const accessToken = session?.accessToken;

  const [fromAccountId, setFromAccountId] = useState('');
  const [toAccountNumber, setToAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmationId, setConfirmationId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    dispatch(loadAccounts({ customerId, accessToken }));
  }, [dispatch, customerId, accessToken]);

  useEffect(() => {
    if (!fromAccountId && accounts.length > 0) {
      setFromAccountId(accounts[0].id);
    }
  }, [accounts, fromAccountId]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setConfirmationId(null);

    const nextErrors: FormErrors = {};
    if (!isValidAccountNumber(toAccountNumber)) {
      nextErrors.toAccountNumber = 'Enter a valid 10-digit WGB account number.';
    }
    const amountCheck = validateTransferAmount(amount);
    if (!amountCheck.valid) {
      nextErrors.amount =
        amountCheck.reason === 'too-large'
          ? 'Amount exceeds the per-transfer limit.'
          : 'Enter a valid amount greater than $0.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const result = await submitTransfer({
        fromAccountId,
        toAccountNumber,
        amountInMinorUnits: Math.round(Number(amount) * 100),
      });
      setConfirmationId(result.confirmationId);
      setToAccountNumber('');
      setAmount('');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <h1>{translate('transfer.title', locale)}</h1>

      <Card style={{ maxWidth: 420 }}>
        <form onSubmit={handleSubmit} noValidate>
          <Stack gap="4">
            <Select
              label={translate('transfer.fromAccount', locale)}
              value={fromAccountId}
              onChange={(event) => setFromAccountId(event.target.value)}
              options={accounts.map((account) => ({ value: account.id, label: account.nickname }))}
            />

            <TextField
              label={translate('transfer.toAccount', locale)}
              value={toAccountNumber}
              onChange={(event) => setToAccountNumber(event.target.value)}
              error={errors.toAccountNumber}
              hint={errors.toAccountNumber ? undefined : '10 digits, no dashes or spaces.'}
              inputMode="numeric"
              required
            />

            <TextField
              label={translate('transfer.amount', locale)}
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              error={errors.amount}
              required
            />

            <Button type="submit" isLoading={isSubmitting}>
              {translate('transfer.submit', locale)}
            </Button>

            <div role="status" aria-live="polite">
              {confirmationId && (
                <p>
                  {translate('transfer.success', locale)} Confirmation: {confirmationId}
                </p>
              )}
            </div>
          </Stack>
        </form>
      </Card>
    </div>
  );
}
