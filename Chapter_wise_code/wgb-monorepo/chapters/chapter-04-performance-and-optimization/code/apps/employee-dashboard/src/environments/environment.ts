/**
 * Development defaults. Chapter 10 expands this file per the book's
 * "Environment management and feature flags" section (Development /
 * Staging-UAT / Production, each with its own config) - for now it just
 * needs to answer one question: mock data or a real API?
 */
export const environment = {
  production: false,
  useMocks: true,
  apiBaseUrl: 'http://localhost:3334/api',
};
