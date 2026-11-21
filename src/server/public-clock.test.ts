import { describe, expect, it } from 'vitest'
import { publicNow } from './public-clock'

const real = () => new Date('2027-03-01T10:00:00.000Z')

describe('public clock', () => {
  it('uses the real time in production, ignoring any seed reference time', () => {
    expect(publicNow('production', undefined, real).toISOString()).toBe('2027-03-01T10:00:00.000Z')
    expect(publicNow('production', '2026-09-19T04:30:00.000Z', real).toISOString()).toBe('2027-03-01T10:00:00.000Z')
  })

  it('keeps the fixed seed reference time in local and preview', () => {
    expect(publicNow('local', undefined, real).toISOString()).toBe('2026-09-19T04:30:00.000Z')
    expect(publicNow('preview', '2026-10-01T00:00:00.000Z', real).toISOString()).toBe('2026-10-01T00:00:00.000Z')
  })
})
