import { describe, expect, it } from 'vitest'
import { initialPublicSiteMigrationStatus } from './initial-public-site'

describe('initial public site migration status', () => {
  it('does not present a no-op marker as a generated or applied migration', () => {
    expect(initialPublicSiteMigrationStatus).toMatchObject({
      generated: false,
      applied: false,
    })
  })
})
