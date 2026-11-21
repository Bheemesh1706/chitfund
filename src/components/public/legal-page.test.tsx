import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { LegalPage } from './support-pages'

vi.mock('next/navigation', () => ({ usePathname: () => '/ta/legal/privacy', useSearchParams: () => new URLSearchParams(), useRouter: () => ({ refresh() {} }) }))

const render = (locale: 'en' | 'ta', document: Parameters<typeof LegalPage>[0]['document']) => renderToStaticMarkup(<LegalPage locale={locale} kind="privacy" document={document} />)

describe('LegalPage (D-008, D-011, D-074)', () => {
  const approved = { kind: 'privacy', status: 'published' as const, title: 'தனியுரிமை அறிவிப்பு', body: '## தரவு\nஉங்கள் தகவல் பாதுகாப்பாக வைக்கப்படும்.' }

  it('renders an approved Tamil document in Tamil, with no English fallback text', () => {
    const html = render('ta', approved)
    expect(html).toContain('தனியுரிமை அறிவிப்பு')
    expect(html).toContain('உங்கள் தகவல் பாதுகாப்பாக வைக்கப்படும்.')
    expect(html).toContain('கிளையை தொடர்புகொள்ளவும்')
    expect(html).not.toContain('Contact the branch')
    expect(html).not.toContain('approval-pending')
  })

  it('keeps the not-available state, in Tamil only, while the Tamil record is pending or missing', () => {
    for (const document of [{ status: 'pending' as const, kind: 'privacy' }, null]) {
      const html = render('ta', document)
      expect(html).toContain('data-state="approval-pending"')
      expect(html).toContain('இந்தப் பக்கம் இன்னும் தமிழில் கிடைக்கவில்லை')
      expect(html).not.toContain('This document is not available yet')
    }
  })

  it('still renders the English document and the English not-available state', () => {
    expect(render('en', { kind: 'privacy', status: 'published', title: 'Privacy notice', body: 'Plain text.' })).toContain('Contact the branch')
    expect(render('en', { status: 'pending', kind: 'privacy' })).toContain('This document is not available yet')
  })
})
