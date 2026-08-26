import { forwardRef, type ButtonHTMLAttributes } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner and disables the button - use for in-flight transfers, form submits, etc. */
  isLoading?: boolean;
}

/**
 * WGB's baseline button. Every clickable action in customer-portal and
 * marketing-site should use this rather than a bare `<button>`, so that
 * focus rings, disabled states, and loading states stay consistent across
 * the product - the "component reuse is an architectural mandate" rule
 * from docs/coding-standards.md.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', isLoading = false, disabled, className, children, ...rest },
  ref,
) {
  const classes = ['wgb-button', `wgb-button--${variant}`, `wgb-button--${size}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      ref={ref}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...rest}
    >
      {isLoading && <span className="wgb-button__spinner" aria-hidden="true" />}
      <span className={isLoading ? 'wgb-button__label wgb-button__label--loading' : undefined}>
        {children}
      </span>
    </button>
  );
});
