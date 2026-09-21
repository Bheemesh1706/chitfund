import { describe, expect, it } from 'vitest'
import { recoveryRoute } from './route-recovery'

describe('recoveryRoute', () => {
  it('preserves Tamil and nested route identity', () => expect(recoveryRoute('/ta/auctions/current')).toEqual({ locale: 'ta', routeKey: 'auctions-current' }))
  it('uses a not-found state rather than Home for unknown routes', () => expect(recoveryRoute('/ta/not-here')).toEqual({ locale: 'ta', routeKey: 'not-found' }))
})
