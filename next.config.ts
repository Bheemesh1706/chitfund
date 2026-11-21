import type { NextConfig } from 'next'
import { withPayload } from '@payloadcms/next/withPayload'

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1'],
  reactStrictMode: true,
  experimental: { globalNotFound: true },
  // Streamed metadata lands in <body> for ordinary browsers, and in about half of audited loads the description stayed there
  // (Lighthouse "no meta description"). Block on metadata for every client so title, description, robots and canonical are always in <head>.
  htmlLimitedBots: /.*/,
}

export default withPayload(nextConfig)
