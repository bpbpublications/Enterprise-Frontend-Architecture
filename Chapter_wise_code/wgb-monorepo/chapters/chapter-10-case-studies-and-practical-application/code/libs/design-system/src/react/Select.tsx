import { forwardRef, useId, type SelectHTMLAttributes } from 'react';
import './TextField.css'; // Select shares TextField's field/label/message styling on purpose.

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  label: string;
  options: SelectOption[];
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, options, error, id, className, ...rest },
  ref,
) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const messageId = `${fieldId}-message`;

  return (
    <div className={['wgb-field', className].filter(Boolean).join(' ')}>
      <label htmlFor={fieldId} className="wgb-field__label">
        {label}
      </label>
      <select
        ref={ref}
        id={fieldId}
        className={error ? 'wgb-field__input wgb-field__input--error' : 'wgb-field__input'}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? messageId : undefined}
        {...rest}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={messageId} className="wgb-field__message wgb-field__message--error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
