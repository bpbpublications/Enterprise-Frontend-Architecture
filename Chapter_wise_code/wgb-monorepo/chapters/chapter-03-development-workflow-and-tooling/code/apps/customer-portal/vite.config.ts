import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Chapter 5 adds Module Federation config here (a separate `vite.config.mf.ts`
// used only for the federated build) once micro frontends are introduced -
// keeping the plain dev config simple until then.
export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/customer-portal',
  server: {
    port: 4200,
    host: 'localhost',
  },
  preview: {
    port: 4300,
    host: 'localhost',
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@wgb/design-system': resolve(__dirname, '../../libs/design-system/src/index.ts'),
      '@wgb/utilities': resolve(__dirname, '../../libs/utilities/src/index.ts'),
      '@wgb/auth-react': resolve(__dirname, '../../libs/auth/react-auth/src/index.ts'),
      '@wgb/sample-data': resolve(__dirname, '../../libs/sample-data/src/index.ts'),
    },
  },
  build: {
    outDir: '../../dist/apps/customer-portal',
    reportCompressedSize: true,
    commonjsOptions: { transformMixedEsModules: true },
  },
});
