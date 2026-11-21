import { env, type AppEnvironment } from '@/server/env'

const DEFAULT_REFERENCE_TIME = '2026-09-19T04:30:00.000Z'

/**
 * The time public auction pages judge freshness against. Local and preview use the fixed seed reference time
 * so fixtures and tests stay deterministic; production always uses the real clock (it previously used the
 * frozen seed time, so a launched site would never show a current auction or expire a stale one).
 */
export function publicNow(appEnv: AppEnvironment, seedReferenceTime: string | undefined, real: () => Date = () => new Date()): Date {
  return appEnv === 'production' ? real() : new Date(seedReferenceTime ?? DEFAULT_REFERENCE_TIME)
}

export const publicClock = { now: () => publicNow(env.appEnv, process.env.SEED_REFERENCE_TIME) }
