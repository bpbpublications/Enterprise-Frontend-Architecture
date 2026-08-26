import type { HTMLAttributes, ReactNode } from 'react';
import './Card.css';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: ReactNode;
  action?: ReactNode;
  padded?: boolean;
}

/** Generic surface used for account summaries, dashboard widgets, and offer tiles. */
export function Card({ title, action, padded = true, className, children, ...rest }: CardProps) {
  const classes = ['wgb-card', padded && 'wgb-card--padded', className].filter(Boolean).join(' ');

  return (
    <div className={classes} {...rest}>
      {(title || action) && (
        <div className="wgb-card__header">
          {title && <h3 className="wgb-card__title">{title}</h3>}
          {action && <div className="wgb-card__action">{action}</div>}
        </div>
      )}
      <div className="wgb-card__body">{children}</div>
    </div>
  );
}
