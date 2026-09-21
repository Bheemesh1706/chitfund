import { describe, expect, it } from 'vitest'
import { safeLocaleSearch } from './language-switch'

describe('language switch query contract', () => {
  it('preserves only allowlisted public route state', () => {
    const output = safeLocaleSearch(new URLSearchParams('group=G-01&from=2026-09-20&to=2026-09-21&page=2&plan=plan%3Asample-1&source=home&admin=true'))
    expect(output).toBe('group=G-01&from=2026-09-20&to=2026-09-21&page=2&plan=plan%3Asample-1')
  })

  it('drops unknown or empty values rather than carrying them across locales', () => {
    expect(safeLocaleSearch(new URLSearchParams('source=contact&token=private&group='))).toBeUndefined()
  })
})
