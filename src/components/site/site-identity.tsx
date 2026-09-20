import Image from 'next/image'
import Link from 'next/link'
import type { PublicLocale } from '@/server/route-registry'

export function SiteIdentity({ locale }: { locale: PublicLocale }) {
  const tamil = locale === 'ta'
  return <Link className="site-identity" href={`/${locale}`} data-qa="shell-identity" aria-label={tamil ? 'ஸ்ரீ கருமாரி அம்மன் சீட்டு நிதி முகப்பு' : 'Sri Karumari Amman Chit Funds home'}>
    <Image src="/brand/sri-karumari-amman-logo-preview.jpeg" width={256} height={256} alt="Sri Karumari Amman Chit Funds logo" priority />
    <span><strong>{tamil ? 'ஸ்ரீ கருமாரி அம்மன் சீட்டு நிதி' : 'Sri Karumari Amman Chit Funds'}</strong><small>{tamil ? 'திருவேற்காடு, சென்னை' : 'Thiruverkadu, Chennai'}</small></span>
  </Link>
}
