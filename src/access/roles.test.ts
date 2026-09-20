import { describe, expect, it } from 'vitest'
import { authenticatedStaff, hasAnyRole, hasRole } from './roles'

describe('role predicates', () => {
  it('denies missing and unrelated users by default', () => {
    expect(hasRole(undefined, 'administrator')).toBe(false)
    expect(hasAnyRole({ roles: ['auction_editor'] }, ['legal_reviewer'])).toBe(false)
  })

  it('recognises only explicit staff roles', () => {
    expect(hasRole({ roles: ['reviewer_publisher'] }, 'reviewer_publisher')).toBe(true)
  })

  it('denies unauthenticated Local API-style staff access', () => {
    expect(authenticatedStaff({ req: { user: null } } as never)).toBe(false)
    expect(authenticatedStaff({ req: { user: { roles: ['content_editor'] } } } as never)).toBe(true)
  })
})
