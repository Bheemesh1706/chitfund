import type { ClientIpHeader } from './env'

/**
 * Identity for the per-device/IP enquiry limit (owner decision 2026-11-21). The chosen header is trusted only
 * because production hosting overwrites what the client sent; see production-setup.md section 4.
 * With `x-real-ip` there is deliberately no fallback to X-Forwarded-For, which the client could forge.
 */
export function clientIdentity(headers: Headers, header: ClientIpHeader): string {
  const realIp = headers.get('x-real-ip')?.trim()
  if (header === 'x-real-ip') return realIp || 'unknown-client'
  return headers.get('x-forwarded-for')?.split(',')[0]?.trim() || realIp || 'unknown-client'
}
