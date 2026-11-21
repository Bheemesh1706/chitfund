/**
 * Applies pending migrations: `pnpm payload:migrate`.
 *
 * Replaces the stock `payload migrate` CLI in this script. On Node 20.19 that
 * CLI sometimes never finishes loading the config and exits 0 with no output,
 * so a deploy would continue against an unmigrated database (launch rehearsal,
 * roughly one run in three). Loading through getPayload is reliable, and this
 * script exits non-zero unless every migration on disk is recorded as run.
 */
process.env.PAYLOAD_MIGRATING = 'true'

async function main() {
  const [{ default: config }, { getMigrations, getPayload, readMigrationFiles }, { assertNoPendingMigrations }] = await Promise.all([
    import(`${process.cwd()}/src/payload.config.ts`), import('payload'), import(`${process.cwd()}/src/server/migration-check.ts`),
  ])
  const payload = await getPayload({ config, disableOnInit: true })
  try {
    await payload.db.migrate()
    const [available, { existingMigrations }] = await Promise.all([readMigrationFiles({ payload }), getMigrations({ payload })])
    assertNoPendingMigrations(available.map((m) => m.name), existingMigrations.map((m) => m.name))
    console.info(JSON.stringify({ event: 'migrations_applied', total: available.length }))
  } finally {
    await payload.destroy()
  }
}

try {
  await main()
  process.exit(0)
} catch (error) {
  console.error(error instanceof Error ? error.message : 'migration failed')
  process.exit(1)
}
