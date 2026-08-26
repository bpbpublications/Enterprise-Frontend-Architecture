import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import './TextField.css';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string;
  /** Shown below the field regardless of state - e.g. "10 digits, no dashes." */
  hint?: string;
  /** Shown below the field instead of the hint, and flips the field into an error state. */
  error?: string;
}

/**
 * WGB's form architecture rule, made unavoidable rather than just
 * documented: every field gets a real `<label for>`, and an error message
 * is wired to the input via `aria-describedby` + `aria-invalid` -
 * automatically, from this one component, rather than left to whoever
 * builds the next form to remember. This is Chapter 6's "form
 * architecture" section applied, not just described.
 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, hint, error, id, className, ...rest },
  ref,
) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const messageId = `${fieldId}-message`;
  const message = error ?? hint;

  return (
    <div className={['wgb-field', className].filter(Boolean).join(' ')}>
      <label htmlFor={fieldId} className="wgb-field__label">
        {label}
        {rest.required && (
          <span aria-hidden="true" className="wgb-field__required">
            {' '}
            *
          </span>
        )}
      </label>
      <input
        ref={ref}
        id={fieldId}
        className={error ? 'wgb-field__input wgb-field__input--error' : 'wgb-field__input'}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={message ? messageId : undefined}
        {...rest}
      />
      {message && (
        <p
          id={messageId}
          className={error ? 'wgb-field__message wgb-field__message--error' : 'wgb-field__message'}
          role={error ? 'alert' : undefined}
        >
          {message}
        </p>
      )}
    </div>
  );
});
