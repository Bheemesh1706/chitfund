export type RateLimitResult = { allowed: true } | { allowed: false }

/** Single-process protection for local/preview only. Production must use an approved shared limiter. */
export class MemoryPreviewRateLimiter {
  private readonly attempts = new Map<string, number[]>()
  constructor(private readonly limit = 5, private readonly windowMs = 60_000, private readonly now: () => number = Date.now) {}
  check(key: string): RateLimitResult {
    const cutoff = this.now() - this.windowMs
    const recent = (this.attempts.get(key) ?? []).filter((time) => time > cutoff)
    if (recent.length >= this.limit) { this.attempts.set(key, recent); return { allowed: false } }
    recent.push(this.now()); this.attempts.set(key, recent)
    return { allowed: true }
  }
}
