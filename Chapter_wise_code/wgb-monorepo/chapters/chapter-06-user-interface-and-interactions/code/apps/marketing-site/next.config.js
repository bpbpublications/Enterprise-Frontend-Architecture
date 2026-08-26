// @ts-check

/**
 * Chapter 4 adds the `headers()` block below - long-lived, immutable
 * caching for hashed static assets, matching docs/deployment-standards.md's
 * "cache-first for static assets" rule. Pages themselves are intentionally
 * NOT cached here; that's a CDN/regional-routing decision made at deploy
 * time (see "Multi-region & CDN strategy" in that same doc), not something
 * to hardcode into the app.
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@wgb/design-system', '@wgb/utilities'],

  async headers() {
    return [
      {
        // Next's build output hashes filenames under _next/static, so it's
        // always safe to cache them "forever" - a new deploy gets new
        // filenames, never a stale one served from cache.
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/favicon.svg',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }],
      },
    ];
  },
};

module.exports = nextConfig;
