/**
 * Migration-generation status for the governed public-site schema.
 *
 * This is deliberately outside Payload's `src/migrations` directory. A
 * generated Payload migration needs a reachable blank PostgreSQL database and
 * has not yet been generated or applied in this workspace. Keeping this
 * status separate prevents a no-op from being mistaken for schema evidence.
 */
export const initialPublicSiteMigrationStatus = {
  generated: false,
  applied: false,
  reason: 'A blank PostgreSQL rehearsal is required before generating the initial Payload migration.',
} as const
