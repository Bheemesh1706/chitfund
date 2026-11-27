import type { Metadata } from 'next'
import { routePaths } from '@/components/site/site-routes'
import { env } from '@/server/env'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'

const labels: Record<PublicLocale, Record<PageRouteKey, string>> = {
en: {
  home: 'Home',
  about: 'About',
  'how-chits-work': 'How chits work',
  plans: 'Plans and examples',
  'why-us': 'Why us',
  auctions: 'Auction notices',
  'auctions-current': 'Current auction notices',
  'auctions-upcoming': 'Upcoming auction notices',
  branch: 'Branch information',
  faqs: 'Frequently asked questions',
  contact: 'Contact the branch',
  'legal-privacy': 'Privacy notice',
  'legal-terms': 'Terms',
  'legal-grievance': 'Grievance information',
  'legal-accessibility': 'Accessibility',
  'legal-regulatory-disclosures': 'Regulatory disclosures',
},
ta: {
  home: 'முகப்பு', about: 'நிறுவனம்', 'how-chits-work': 'சீட்டு செயல்முறை', plans: 'திட்டங்களும் உதாரணங்களும்', 'why-us': 'ஏன் எங்களுடன் சேர வேண்டும்', auctions: 'ஏல அறிவிப்புகள்', 'auctions-current': 'தற்போதைய ஏல அறிவிப்புகள்', 'auctions-upcoming': 'வரவிருக்கும் ஏல அறிவிப்புகள்', branch: 'கிளை தகவல்', faqs: 'அடிக்கடி கேட்கப்படும் கேள்விகள்', contact: 'கிளையை தொடர்புகொள்ளவும்', 'legal-privacy': 'தனியுரிமை அறிவிப்பு', 'legal-terms': 'விதிமுறைகள்', 'legal-grievance': 'குறைதீர் தகவல்', 'legal-accessibility': 'அணுகல்தன்மை', 'legal-regulatory-disclosures': 'ஒழுங்குமுறை வெளிப்படுத்தல்கள்',
},
}

function publicPath(locale: PublicLocale, routeKey: PageRouteKey) {
  return `/${locale}${routePaths[routeKey]}`
}

/** Pages send `noindex, nofollow` unless `SITE_INDEXING_ENABLED=true` (launch switch, D-069). Relative paths resolve against metadataBase (SITE_URL, default https://chits.fund). */
export function publicPageMetadata(locale: PublicLocale, routeKey: PageRouteKey, indexing: boolean = env.siteIndexingEnabled): Metadata {
  const label = labels[locale][routeKey]
  const identity = locale === 'ta' ? 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ்' : 'Sri Devi Karumari Amman Chit Funds'
  const title = `${label} | ${identity}`
  return {
    title,
    description: locale === 'ta' ? `${label} — ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ், திருவேற்காடு, சென்னை.` : `${label} — Sri Devi Karumari Amman Chit Funds, Thiruverkadu, Chennai.`,
    ...(indexing ? {} : { robots: { index: false, follow: false } }),
    alternates: {
      canonical: publicPath(locale, routeKey),
      languages: { en: publicPath('en', routeKey), ta: publicPath('ta', routeKey) },
    },
    openGraph: {
      title,
      description: locale === 'ta' ? 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ், திருவேற்காடு, சென்னை.' : 'Sri Devi Karumari Amman Chit Funds, Thiruverkadu, Chennai.',
      images: [{ url: '/brand/sri-devi-karumari-amman-logo.jpeg', width: 256, height: 256, alt: 'Sri Devi Karumari Amman Chit Funds identity logo' }],
    },
    icons: { icon: '/brand/sri-devi-karumari-amman-logo.jpeg' },
  }
}
