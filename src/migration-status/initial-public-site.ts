/**
 * Migration-generation status for the governed public-site schema.
 *
 * `src/migrations/001_initial_public_site.ts` was generated from the current
 * Payload schema with Node 20.19.5. It is executable SQL, but has not been
 * applied: blank PostgreSQL rehearsal and rollback remain release gates.
 */
export const initialPublicSiteMigrationStatus = {
  generated: true,
  applied: false,
  reason: 'A blank PostgreSQL rehearsal and rollback are still required before this generated migration can be accepted for release.',
} as const
