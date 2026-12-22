import { describe, expect, it } from 'vitest'
import packageJson from '../../package.json'
import { clientIdentity } from './client-identity'

const forwarded = new Headers({ 'x-forwarded-for': '203.0.113.9, 198.51.100.1', 'x-real-ip': '192.0.2.5' })

describe('clientIdentity', () => {
  it('takes the first forwarded value by default, then X-Real-IP', () => {
    expect(clientIdentity(forwarded, 'x-forwarded-for')).toBe('203.0.113.9')
    expect(clientIdentity(new Headers({ 'x-real-ip': '192.0.2.5' }), 'x-forwarded-for')).toBe('192.0.2.5')
    expect(clientIdentity(new Headers(), 'x-forwarded-for')).toBe('unknown-client')
  })

  it('ignores a client-supplied X-Forwarded-For when configured for X-Real-IP', () => {
    expect(clientIdentity(forwarded, 'x-real-ip')).toBe('192.0.2.5')
    expect(clientIdentity(new Headers({ 'x-forwarded-for': '203.0.113.9' }), 'x-real-ip')).toBe('unknown-client')
  })
})

describe('start script', () => {
  // Railway (Railpack) starts the service with `start`. No -p or -H: next start reads PORT, and -H breaks the proxy (production-setup.md section 2).
  it('is plain next start', () => {
    expect(packageJson.scripts.start).toBe('next start')
  })
})
