import spacingTokens from '../../../../docs/design-system/tokens/spacing.json';

export const spacing = spacingTokens;

export function buildSpacingCssVariables(): Record<string, string> {
  const cssVars: Record<string, string> = {};

  for (const [key, value] of Object.entries(spacingTokens.space)) {
    cssVars[`--wgb-space-${key}`] = value;
  }
  for (const [key, value] of Object.entries(spacingTokens.radius)) {
    cssVars[`--wgb-radius-${key}`] = value;
  }
  for (const [key, value] of Object.entries(spacingTokens.elevation)) {
    cssVars[`--wgb-elevation-${key}`] = value;
  }

  return cssVars;
}
