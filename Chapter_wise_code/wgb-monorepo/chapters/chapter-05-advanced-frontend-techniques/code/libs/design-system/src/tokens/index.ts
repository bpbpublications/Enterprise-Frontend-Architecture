export * from './colors';
export * from './typography';
export * from './spacing';

import { buildColorCssVariables } from './colors';
import { buildTypographyCssVariables } from './typography';
import { buildSpacingCssVariables } from './spacing';

/**
 * Injects every design token as a CSS custom property on `:root`. Called
 * once at app startup (see apps/customer-portal/src/main.tsx) so component
 * styles anywhere in the tree can reference `var(--wgb-color-brand-navy-900)`
 * without each app hand-rolling its own theme file.
 */
export function applyWgbThemeToDocument(doc: Document = document): void {
  const allVars = {
    ...buildColorCssVariables(),
    ...buildTypographyCssVariables(),
    ...buildSpacingCssVariables(),
  };

  for (const [name, value] of Object.entries(allVars)) {
    doc.documentElement.style.setProperty(name, value);
  }
}
