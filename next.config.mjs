import { fileURLToPath } from 'node:url'
import { withPayload } from '@payloadcms/next/withPayload'
import { boardPagePaths } from './src/design/routes.mjs'

export default withPayload({
  experimental: {
    agentUpgrade: false,
    useCache: true,
    serverActions: { bodySizeLimit: '12mb' },
  },
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
  agentRules: false,
  allowedDevOrigins: ['192.168.1.18', '192.168.1.23', '127.0.0.1', 'localhost'],
  devIndicators: false,
  distDir: process.env.AJ_BUILD_DIR || '.next',
  reactCompiler: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    localPatterns: [
      { pathname: '/images/**' },
      { pathname: '/api/media/**' },
      { pathname: '/logo.png' },
    ],
  },
  async redirects() {
    return [
      ...Object.entries(boardPagePaths).flatMap(([board, destination]) =>
        ['', '/pages'].map((prefix) => ({
          source: `${prefix}/${board}.dc.html`,
          destination,
          permanent: true,
        })),
      ),
      { source: '/parts', destination: '/products', permanent: true },
      { source: '/catalog', destination: '/products', permanent: true },
      {
        source: '/guides/:slug*',
        destination: '/resources/:slug*',
        permanent: true,
      },
      { source: '/facility', destination: '/about', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/request-a-quote', destination: '/rfq', permanent: true },
      { source: '/quote', destination: '/rfq', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
          },
          {
            key: 'Content-Security-Policy',
            value:
              "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; frame-src 'self' https://www.google.com https://maps.google.com",
          },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ]
  },
})
