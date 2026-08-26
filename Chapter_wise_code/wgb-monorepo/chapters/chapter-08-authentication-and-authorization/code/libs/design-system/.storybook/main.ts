import type { StorybookConfig } from '@storybook/react-vite';

// Chapter 6: @storybook/addon-a11y runs axe-core against every story and
// surfaces violations right in the Storybook UI - the same automated
// accessibility check docs/coding-standards.md requires, but visible at
// component-authoring time instead of only in CI.
const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
};

export default config;
