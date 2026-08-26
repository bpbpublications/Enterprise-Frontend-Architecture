import type { ReactNode } from 'react';

/**
 * Content available to screen readers but not sighted users - e.g. extra
 * context on an icon-only button. Standard "clip" technique rather than
 * `display: none` (which screen readers also skip) or `opacity: 0` (which
 * still occupies layout space and can be focused unexpectedly).
 */
export function VisuallyHidden({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        position: 'absolute',
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: 'hidden',
        clip: 'rect(0, 0, 0, 0)',
        whiteSpace: 'nowrap',
        border: 0,
      }}
    >
      {children}
    </span>
  );
}
