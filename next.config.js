const { withSentryConfig } = require('@sentry/nextjs');

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://sentry.io;",
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.jerumed-nexus.ch',
          },
        ],
        destination: 'https://jerumed-nexus.ch/:path*',
        permanent: true,
      },
      {
        source: '/de-DE/:path*',
        destination: '/de-CH/:path*',
        permanent: true,
      },
      {
        source: '/de-DE',
        destination: '/de-CH',
        permanent: true,
      }
    ];
  },
  async rewrites() {
    return [
      {
        source: '/:lang(de-CH|en|de-DE)/sitemap.xml',
        destination: '/sitemap.xml',
      },
      {
        source: '/sitemap_index.xml',
        destination: '/sitemap.xml',
      },
      {
        source: '/:lang(de-CH|en|de-DE)/sitemap_index.xml',
        destination: '/sitemap.xml',
      },
    ];
  },
};

// Wrapping with Sentry instruments the app and (when SENTRY_ORG/PROJECT/AUTH_TOKEN
// are set) uploads source maps. With those unset, source-map upload is skipped
// and runtime error capture still works.
module.exports = nextConfig;
