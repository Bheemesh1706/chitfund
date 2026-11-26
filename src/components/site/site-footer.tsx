import Link from 'next/link'
import Image from 'next/image'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'
import { routeHref } from './site-routes'

export function SiteFooter({ items, locale, previewMode = true }: { items: { label: string; routeKey: PageRouteKey }[]; locale: PublicLocale; previewMode?: boolean }) {
  const tamil = locale === 'ta'
  return <footer className="site-footer" data-qa="shell-footer"><div className="shell"><Link className="site-footer__identity" href={routeHref(locale, 'home')} aria-label={tamil ? 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ் முகப்பு' : 'Sri Devi Karumari Amman Chit Funds home'}><Image src="/brand/sri-devi-karumari-amman-logo.jpeg" width={256} height={256} sizes="48px" alt="" /><span>{tamil ? 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ்' : 'Sri Devi Karumari Amman Chit Funds'}</span></Link>{previewMode ? <p>{tamil ? 'மாதிரி உள்ளடக்கம் — தகவலை வெளியிடுவதற்கு முன் சரிபார்க்கவும்.' : 'Sample content — verify information before publication.'}</p> : null}<nav aria-label={tamil ? 'அடிக்குறிப்பு வழிசெலுத்தல்' : 'Footer navigation'}>{items.map((item) => <Link key={item.routeKey} href={routeHref(locale, item.routeKey)}>{item.label}</Link>)}</nav></div></footer>
}
