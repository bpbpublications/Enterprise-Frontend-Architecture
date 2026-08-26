import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

/**
 * Vite has no native equivalent of Webpack 5's Module Federation, so this
 * uses @originjs/vite-plugin-federation, the community implementation of
 * the same idea for Vite-based apps. Conceptually identical to what the
 * book describes: this app exposes a component at a well-known URL
 * (`remoteEntry.js`), and any host (here, customer-portal) can fetch and
 * mount it at runtime without either app being rebuilt together.
 */
export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/mf-notifications',
  server: { port: 4210 },
  preview: { port: 4210 },
  plugins: [
    react(),
    federation({
      name: 'mfNotifications',
      filename: 'remoteEntry.js',
      exposes: {
        './NotificationsBell': './src/NotificationsBell.tsx',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  build: {
    outDir: '../../dist/apps/mf-notifications',
    target: 'esnext',
    modulePreload: false,
    cssCodeSplit: false,
  },
});
