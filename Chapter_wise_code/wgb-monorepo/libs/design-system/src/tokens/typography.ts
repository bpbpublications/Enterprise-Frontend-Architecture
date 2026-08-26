import typographyTokens from '../../../../docs/design-system/tokens/typography.json';

export const typography = typographyTokens;

export function buildTypographyCssVariables(): Record<string, string> {
  const cssVars: Record<string, string> = {
    '--wgb-font-base': typographyTokens.fontFamily.base.value,
    '--wgb-font-mono': typographyTokens.fontFamily.mono.value,
  };

  for (const [size, token] of Object.entries(typographyTokens.fontSize)) {
    cssVars[`--wgb-font-size-${size}`] = token.value;
    cssVars[`--wgb-line-height-${size}`] = token.lineHeight;
  }

  return cssVars;
}
