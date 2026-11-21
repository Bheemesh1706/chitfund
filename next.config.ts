import type { NextConfig } from 'next'
import { withPayload } from '@payloadcms/next/withPayload'

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1'],
  reactStrictMode: true,
  experimental: { globalNotFound: true },
  // Streamed metadata lands in <body> for ordinary browsers, and in about half of audited loads the description stayed there
  // (Lighthouse "no meta description"). Block on metadata for every client so title, description, robots and canonical are always in <head>.
  htmlLimitedBots: /.*/,
  // Pages that read the query string or must follow the real clock are rendered per request and Next marks them `no-store`,
  // which blocks the browser's back/forward cache. Say `no-cache` instead: still revalidated on every request, never shared.
  // The cached pages (about, how-chits-work, why-us, branch, legal) are left out so Next's own `s-maxage` header stands (D-075).
  async headers() {
    const value = 'private, no-cache, max-age=0, must-revalidate'
    return ['', '/plans', '/faqs', '/contact', '/auctions', '/auctions/current', '/auctions/upcoming'].map((route) => ({ source: `/:locale(en|ta)${route}`, headers: [{ key: 'Cache-Control', value }] }))
  },
}

export default withPayload(nextConfig)
