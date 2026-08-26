import { buildColorCssVariables } from './colors';
import { buildTypographyCssVariables } from './typography';
import { buildSpacingCssVariables } from './spacing';
import { applyWgbThemeToDocument } from './index';

/**
 * These tokens are the single source of truth every app themes itself
 * from (docs/design-system/brand-guidelines.md's token pipeline) - if the
 * flatten/naming logic here silently breaks, every app's CSS custom
 * properties break with it, invisibly, since nothing else would catch it
 * until a page rendered unstyled. That's exactly the kind of failure a
 * fast, dependency-free unit test is for.
 */
describe('design tokens', () => {
  it('flattens color tokens into --wgb-color-{group}-{name} custom properties', () => {
    const vars = buildColorCssVariables();
    expect(vars['--wgb-color-brand-navy-900']).toBe('#0B2545');
    expect(vars['--wgb-color-semantic-danger-600']).toBe('#C4322F');
    // The $description metadata key must never leak into the flattened output.
    expect(Object.keys(vars).some((key) => key.includes('$description'))).toBe(false);
  });

  it('flattens typography tokens', () => {
    const vars = buildTypographyCssVariables();
    expect(Object.keys(vars).length).toBeGreaterThan(0);
  });

  it('flattens spacing tokens', () => {
    const vars = buildSpacingCssVariables();
    expect(Object.keys(vars).length).toBeGreaterThan(0);
  });

  it('applyWgbThemeToDocument sets every flattened variable on :root', () => {
    const doc = document.implementation.createHTMLDocument('test');
    applyWgbThemeToDocument(doc);
    expect(doc.documentElement.style.getPropertyValue('--wgb-color-brand-navy-900')).toBe('#0B2545');
  });
});
