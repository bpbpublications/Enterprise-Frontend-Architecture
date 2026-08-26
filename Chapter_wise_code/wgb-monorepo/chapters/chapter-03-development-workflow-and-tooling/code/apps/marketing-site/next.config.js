// @ts-check

/**
 * Chapter 4 extends this with image optimization domains, cache-control
 * headers for static assets, and ISR revalidation windows. Kept minimal
 * here since Chapter 2 is only concerned with the app existing and
 * rendering server-side.
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@wgb/design-system', '@wgb/utilities'],
};

module.exports = nextConfig;
