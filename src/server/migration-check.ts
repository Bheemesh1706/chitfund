/**
 * Names of migrations on disk that the database has not recorded as run.
 * `pnpm payload:migrate` must fail unless this is empty afterwards: the stock
 * Payload CLI can exit 0 without running anything (see scripts/migrate.ts).
 */
export function pendingMigrations(available: readonly string[], applied: readonly string[]): string[] {
  const done = new Set(applied)
  return available.filter((name) => !done.has(name))
}

export function assertNoPendingMigrations(available: readonly string[], applied: readonly string[]): void {
  const pending = pendingMigrations(available, applied)
  if (pending.length) throw new Error(`${pending.length} migration(s) not applied: ${pending.join(', ')}`)
}
