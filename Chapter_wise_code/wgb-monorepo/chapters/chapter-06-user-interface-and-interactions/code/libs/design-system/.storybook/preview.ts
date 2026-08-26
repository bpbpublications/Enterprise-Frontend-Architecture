import type { Preview } from '@storybook/react';
import { applyWgbThemeToDocument } from '../src/tokens';

// Apply WGB's design tokens as CSS custom properties before any story renders,
// so components look exactly as they will inside the real apps.
applyWgbThemeToDocument(document);

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    backgrounds: {
      default: 'wgb-light',
      values: [
        { name: 'wgb-light', value: '#F5F7FA' },
        { name: 'wgb-dark', value: '#0B1220' },
      ],
    },
  },
};

export default preview;
