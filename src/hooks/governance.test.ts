import { describe, expect, it } from 'vitest'
import { assertGovernedTransition } from './governance'

const validProduction = { stableKey: 'page-home', _status: 'published' as const, publicationTarget: 'production' as const, isMock: false, sourceReference: 'register', owner: 'owner', verifiedAt: '2026-09-20', verifiedBy: 'reviewer', expiresAt: '2026-10-20', tamilReviewStatus: 'approved' as const, legalReviewStatus: 'approved' as const, publisherApproval: 'approved' as const, title: 'Approved' }
const publisher = { roles: ['reviewer_publisher'] as const }

describe('governed publication', () => {
  it('denies auction editors and legal reviewers from publishing', () => {
    expect(() => assertGovernedTransition(validProduction, { roles: ['auction_editor'] })).toThrow('Only a reviewer/publisher')
    expect(() => assertGovernedTransition(validProduction, { roles: ['legal_reviewer'] })).toThrow('Only a reviewer/publisher')
  })
  it('requires every production gate even for an administrator', () => {
    expect(() => assertGovernedTransition({ ...validProduction, isMock: true }, { roles: ['administrator'] })).toThrow('Only a reviewer/publisher')
    expect(() => assertGovernedTransition({ ...validProduction, isMock: true }, publisher)).toThrow('mock')
    expect(() => assertGovernedTransition({ ...validProduction, title: '[[PLACEHOLDER:TITLE]]' }, publisher)).toThrow('placeholders')
    expect(() => assertGovernedTransition({ ...validProduction, expiresAt: '2026-09-19' }, publisher, undefined, new Date('2026-09-20'))).toThrow('expired')
    expect(() => assertGovernedTransition({ ...validProduction, tamilReviewStatus: 'pending' }, publisher)).toThrow('Tamil')
    expect(() => assertGovernedTransition({ ...validProduction, isMock: true }, { roles: ['administrator', 'reviewer_publisher'] })).toThrow('mock')
  })
  it('makes legal approval insufficient and preserves stable keys', () => {
    expect(() => assertGovernedTransition({ ...validProduction, publisherApproval: 'pending' }, publisher)).toThrow('publisher')
    expect(() => assertGovernedTransition({ ...validProduction, stableKey: 'changed' }, publisher, validProduction)).toThrow('immutable')
  })
})
