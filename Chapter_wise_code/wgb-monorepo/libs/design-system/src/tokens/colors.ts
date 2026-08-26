/**
 * Colors are NOT re-typed by hand here. They're imported straight from
 * docs/design-system/tokens/colors.json, which is the single source of
 * truth described in docs/design-system/brand-guidelines.md's token
 * pipeline. Editing that JSON is enough to change every app - React,
 * Angular (via the generated SCSS partial, see `tokens/build-scss.ts`),
 * and Storybook all read from the same place.
 */
import colorTokens from '../../../../docs/design-system/tokens/colors.json';

export type ColorTokenGroup = keyof typeof colorTokens extends infer K
  ? Exclude<K, '$description'>
  : never;

export const colors = colorTokens;

/** Flattens the token tree into `--wgb-color-{group}-{name}` CSS custom properties. */
export function buildColorCssVariables(): Record<string, string> {
  const cssVars: Record<string, string> = {};

  for (const [group, tokens] of Object.entries(colorTokens)) {
    if (group.startsWith('$')) continue;

    for (const [name, token] of Object.entries(tokens as Record<string, { value: string }>)) {
      cssVars[`--wgb-color-${group}-${name}`] = token.value;
    }
  }

  return cssVars;
}
