import { defineConfig } from 'cypress';
import { nxE2EPreset } from '@nx/cypress/plugins/cypress-preset';

/**
 * Chapter 9's testing-pyramid section pairs Jest unit tests (already in
 * every lib and app since earlier chapters) with a thin layer of Cypress
 * E2E specs covering only the journeys that matter across the whole app -
 * not every permutation, which is what the unit/integration layers below
 * this are for.
 */
export default defineConfig({
  e2e: {
    ...nxE2EPreset(__filename, { cypressDir: 'src' }),
    baseUrl: 'http://localhost:4200',
  },
});
