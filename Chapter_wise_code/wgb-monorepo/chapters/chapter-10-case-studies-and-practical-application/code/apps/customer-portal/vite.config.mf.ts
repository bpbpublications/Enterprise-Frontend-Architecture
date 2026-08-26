import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import { resolve } from 'node:path';

// mf-demo.html (not index.html) is this build's entry - see that file's
// comment for why federation code is kept out of the main app entry.

/**
 * A SEPARATE build config from vite.config.ts, used only when building
 * customer-portal as a Module Federation *host*. This is deliberate:
 * @originjs/vite-plugin-federation reliably federates through
 * `vite build && vite preview`, not the plain HMR dev server - trying to
 * force federation into every `nx serve` would make the everyday dev loop
 * slower and flakier for a feature most engineers on this app don't touch.
 *
 * Run it with:
 *   npx vite build --config vite.config.mf.ts
 *   npx vite preview --config vite.config.mf.ts
 * (with apps/mf-notifications built and served/previewed on :4210 first)
 */
export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/customer-portal-mf',
  server: { port: 4200 },
  preview: { port: 4300 },
  plugins: [
    react(),
    federation({
      name: 'customerPortal',
      remotes: {
        mfNotifications: 'http://localhost:4210/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  resolve: {
    alias: {
      // Kept in sync with vite.config.ts's alias set (Chapter 10 added the
      // feature-flags entries there) - this file's entry point
      // (main.mf.tsx) doesn't currently import them, but the two configs
      // drifting apart is exactly the kind of thing that only surfaces
      // once someone extends the MF demo to render more of the app.
      '@wgb/design-system': resolve(__dirname, '../../libs/design-system/src/index.ts'),
      '@wgb/utilities': resolve(__dirname, '../../libs/utilities/src/index.ts'),
      '@wgb/auth-react': resolve(__dirname, '../../libs/auth/react-auth/src/index.ts'),
      '@wgb/sample-data': resolve(__dirname, '../../libs/sample-data/src/index.ts'),
      '@wgb/feature-flags/react': resolve(__dirname, '../../libs/feature-flags/src/react/index.ts'),
      '@wgb/feature-flags': resolve(__dirname, '../../libs/feature-flags/src/index.ts'),
    },
  },
  build: {
    outDir: '../../dist/apps/customer-portal-mf',
    target: 'esnext',
    modulePreload: false,
    cssCodeSplit: false,
    rollupOptions: {
      input: resolve(__dirname, 'mf-demo.html'),
    },
  },
});
