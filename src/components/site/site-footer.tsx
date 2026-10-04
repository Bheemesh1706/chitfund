import Link from 'next/link'
import Image from 'next/image'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'
import { routeHref } from './site-routes'

export function SiteFooter({ items, locale }: { items: { label: string; routeKey: PageRouteKey }[]; locale: PublicLocale }) {
  const tamil = locale === 'ta'
  return <footer className="site-footer" data-qa="shell-footer"><div className="shell"><Link className="site-footer__identity" href={routeHref(locale, 'home')} aria-label={tamil ? 'ஸ்ரீ தேவி கருமாரி அம்மன் சீட்டு நிதி முகப்பு' : 'Sri Devi Karumari Amman Chit Funds home'}><Image src="/brand/sri-karumari-amman-logo-preview.jpeg" width={256} height={256} alt="" /><span>{tamil ? 'ஸ்ரீ தேவி கருமாரி அம்மன் சீட்டு நிதி' : 'Sri Devi Karumari Amman Chit Funds'}</span></Link><p>{tamil ? 'மாதிரி உள்ளடக்கம் — தகவலை வெளியிடுவதற்கு முன் சரிபார்க்கவும்.' : 'Sample content — verify information before publication.'}</p><nav aria-label={tamil ? 'அடிக்குறிப்பு வழிசெலுத்தல்' : 'Footer navigation'}>{items.map((item) => <Link key={item.routeKey} href={routeHref(locale, item.routeKey)}>{item.label}</Link>)}</nav></div></footer>
}
