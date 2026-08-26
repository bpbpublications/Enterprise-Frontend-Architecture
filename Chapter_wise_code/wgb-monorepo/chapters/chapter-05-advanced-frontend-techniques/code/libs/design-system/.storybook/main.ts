import type { StorybookConfig } from '@storybook/react-vite';

// Minimal config to get the design system running in isolation for Chapter 2.
// Chapter 6 extends this with accessibility (a11y) addon checks and
// interaction tests wired into CI, per docs/coding-standards.md's testing pyramid.
const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
};

export default config;
