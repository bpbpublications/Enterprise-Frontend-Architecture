import type { Metadata } from 'next';
import { buildColorCssVariables, buildTypographyCssVariables, buildSpacingCssVariables } from '@wgb/design-system/tokens';
import './globals.css';

export const metadata: Metadata = {
  title: 'World Global Bank',
  description: 'Enterprise digital banking, built for scale.',
  icons: { icon: '/favicon.svg' },
};

/**
 * Design tokens are rendered as an inline <style> block on the server so
 * there is zero flash of unstyled content and no client-side effect needed
 * (unlike customer-portal/employee-dashboard, which apply them at
 * bootstrap time in the browser) - the SSR-appropriate version of the same
 * idea described in docs/design-system/brand-guidelines.md.
 */
function buildTokenStyleTag(): string {
  const vars = {
    ...buildColorCssVariables(),
    ...buildTypographyCssVariables(),
    ...buildSpacingCssVariables(),
  };
  const declarations = Object.entries(vars)
    .map(([name, value]) => `${name}: ${value};`)
    .join(' ');

  return `:root { ${declarations} }`;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: buildTokenStyleTag() }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
