import type { CSSProperties, HTMLAttributes } from 'react';
import { spacing } from '../tokens/spacing';

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: 'row' | 'column';
  /** A key from the spacing token scale (docs/design-system/tokens/spacing.json), not a raw pixel value. */
  gap?: keyof typeof spacing.space;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
}

/**
 * The most-used layout primitive in the design system. Any time a
 * component reaches for `display: flex` with hardcoded margins between
 * children, it should reach for `<Stack>` instead - one place that knows
 * about the spacing scale, not N components each guessing at "16px vs
 * var(--wgb-space-4)".
 */
export function Stack({
  direction = 'column',
  gap = '4',
  align,
  justify,
  wrap = false,
  style,
  children,
  ...rest
}: StackProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: direction,
        gap: `var(--wgb-space-${gap}, ${spacing.space[gap]})`,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? 'wrap' : 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
