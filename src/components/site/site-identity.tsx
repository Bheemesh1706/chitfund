import Image from 'next/image'
import Link from 'next/link'
import type { PublicLocale } from '@/server/route-registry'

// No aria-label: the link's name is its visible text, which satisfies WCAG 2.5.3 Label in Name (the former "... home" label did not contain the visible locality line).
export function SiteIdentity({ locale }: { locale: PublicLocale }) {
  const tamil = locale === 'ta'
  return <Link className="site-identity" href={`/${locale}`} data-qa="shell-identity">
    <Image src="/brand/sri-devi-karumari-amman-logo.jpeg" width={256} height={256} sizes="48px" alt="" priority />
    <span><strong>{tamil ? 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ்' : 'Sri Devi Karumari Amman Chit Funds'}</strong><small>{tamil ? 'திருவேற்காடு, சென்னை' : 'Thiruverkadu, Chennai'}</small></span>
  </Link>
}
