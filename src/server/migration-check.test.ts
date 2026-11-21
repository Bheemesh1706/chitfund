import { describe, expect, it } from 'vitest'
import { assertNoPendingMigrations, pendingMigrations } from './migration-check'

describe('migration check', () => {
  it('lists migrations on disk the database has not run, in disk order', () => {
    expect(pendingMigrations(['a', 'b', 'c'], ['a'])).toEqual(['b', 'c'])
    expect(pendingMigrations(['a', 'b'], ['b', 'a'])).toEqual([])
  })

  it('ignores applied names that no longer exist on disk', () => {
    expect(pendingMigrations(['a'], ['a', 'old'])).toEqual([])
  })

  it('treats a silent no-op (nothing applied) as a failure', () => {
    expect(() => assertNoPendingMigrations(['a', 'b'], [])).toThrow('2 migration(s) not applied: a, b')
    expect(() => assertNoPendingMigrations(['a', 'b'], ['a', 'b'])).not.toThrow()
  })
})
