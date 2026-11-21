import Link from 'next/link'
import type { ReactNode } from 'react'
import type { PublicSiteShell } from '@/server/public-content'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'
import { DemoBanner } from './demo-banner'
import { LanguageSwitch } from './language-switch'
import { MobileNavigation } from './mobile-navigation'
import { SiteFooter } from './site-footer'
import { SiteIdentity } from './site-identity'
import { SiteNavigation } from './site-navigation'
import { routeHref } from './site-routes'

const defaults: Record<PublicLocale, { nav: { label: string; routeKey: PageRouteKey }[]; footer: { label: string; routeKey: PageRouteKey }[] }> = {
  en: { nav: [{ label: 'Home', routeKey: 'home' }, { label: 'How chits work', routeKey: 'how-chits-work' }, { label: 'Plans', routeKey: 'plans' }, { label: 'Auctions', routeKey: 'auctions' }, { label: 'About', routeKey: 'about' }, { label: 'FAQs', routeKey: 'faqs' }], footer: [{ label: 'Branch', routeKey: 'branch' }, { label: 'Contact', routeKey: 'contact' }, { label: 'Privacy', routeKey: 'legal-privacy' }, { label: 'Terms', routeKey: 'legal-terms' }, { label: 'Grievance', routeKey: 'legal-grievance' }, { label: 'Accessibility', routeKey: 'legal-accessibility' }, { label: 'Regulatory disclosures', routeKey: 'legal-regulatory-disclosures' }] },
  ta: { nav: [{ label: 'முகப்பு', routeKey: 'home' }, { label: 'சீட்டு முறை', routeKey: 'how-chits-work' }, { label: 'திட்டங்கள்', routeKey: 'plans' }, { label: 'ஏலங்கள்', routeKey: 'auctions' }, { label: 'நிறுவனம்', routeKey: 'about' }, { label: 'கேள்விகள்', routeKey: 'faqs' }], footer: [{ label: 'கிளை', routeKey: 'branch' }, { label: 'தொடர்பு', routeKey: 'contact' }, { label: 'தனியுரிமை', routeKey: 'legal-privacy' }, { label: 'விதிமுறைகள்', routeKey: 'legal-terms' }, { label: 'குறைதீர்', routeKey: 'legal-grievance' }, { label: 'அணுகல்தன்மை', routeKey: 'legal-accessibility' }, { label: 'ஒழுங்குமுறை தகவல்', routeKey: 'legal-regulatory-disclosures' }] },
}
/** `previewMode` is decided on the server (never in production) so the demo banner and sample notes stay out of the live site. */
export function PublicShell({ children, locale, routeKey, shell, previewMode = true }: { children: ReactNode; locale: PublicLocale; routeKey: PageRouteKey; shell?: PublicSiteShell; previewMode?: boolean }) {
  const navigation = shell?.nav.length ? shell.nav : defaults[locale].nav
  const footer = shell?.footer.length ? shell.footer : defaults[locale].footer
  return <div data-qa="public-surface"><a className="skip-link" href="#main-content">{locale === 'ta' ? 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to main content'}</a>{previewMode ? <DemoBanner message={shell?.demoBanner} /> : null}<header className="site-header"><div className="shell site-header__inner"><SiteIdentity locale={locale} /><SiteNavigation items={navigation} activeRoute={routeKey} locale={locale} /><div className="site-header__actions"><LanguageSwitch locale={locale} routeKey={routeKey} /><Link className="enquire-link" href={`${routeHref(locale, 'contact')}?source=${routeKey}`}>{locale === 'ta' ? 'விசாரிக்கவும்' : 'Enquire'}</Link><MobileNavigation items={navigation} activeRoute={routeKey} locale={locale} /></div></div></header>{children}<SiteFooter items={footer} locale={locale} previewMode={previewMode} /></div>
}
