import { describe, expect, it } from 'vitest'
import { initialPublicSiteMigrationStatus } from './initial-public-site'

describe('initial public site migration status', () => {
  it('does not present an unexecuted generated migration as applied', () => {
    expect(initialPublicSiteMigrationStatus).toMatchObject({
      generated: true,
      applied: false,
    })
  })
})
