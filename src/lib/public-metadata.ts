import type { Metadata } from 'next'
import { routePaths } from '@/components/site/site-routes'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'

const labels: Record<PublicLocale, Record<PageRouteKey, string>> = {
en: {
  home: 'Public information',
  about: 'About',
  'how-chits-work': 'How chits work',
  plans: 'Sample plans',
  'why-us': 'Why us',
  auctions: 'Auction notices',
  'auctions-current': 'Current auction notices',
  'auctions-upcoming': 'Upcoming auction notices',
  branch: 'Branch information',
  faqs: 'Frequently asked questions',
  contact: 'Preview enquiry',
  'legal-privacy': 'Privacy notice',
  'legal-terms': 'Terms',
  'legal-grievance': 'Grievance information',
  'legal-accessibility': 'Accessibility',
  'legal-regulatory-disclosures': 'Regulatory disclosures',
},
ta: {
  home: 'பொது தகவல்', about: 'நிறுவனம்', 'how-chits-work': 'சிட் செயல்முறை', plans: 'மாதிரி திட்டங்கள்', 'why-us': 'ஏன் எங்களுடன் பேச வேண்டும்', auctions: 'ஏல அறிவிப்புகள்', 'auctions-current': 'தற்போதைய ஏல அறிவிப்புகள்', 'auctions-upcoming': 'வரவிருக்கும் ஏல அறிவிப்புகள்', branch: 'கிளை தகவல்', faqs: 'அடிக்கடி கேட்கப்படும் கேள்விகள்', contact: 'முன்னோட்ட விசாரணை', 'legal-privacy': 'தனியுரிமை அறிவிப்பு', 'legal-terms': 'விதிமுறைகள்', 'legal-grievance': 'குறைதீர் தகவல்', 'legal-accessibility': 'அணுகல்தன்மை', 'legal-regulatory-disclosures': 'ஒழுங்குமுறை வெளிப்படுத்தல்கள்',
},
}

function publicPath(locale: PublicLocale, routeKey: PageRouteKey) {
  return `/${locale}${routePaths[routeKey]}`
}

/** Preview-only metadata. Relative paths resolve against metadataBase (SITE_URL, default https://chits.fund); production publication stays a release gate. */
export function publicPageMetadata(locale: PublicLocale, routeKey: PageRouteKey): Metadata {
  const label = labels[locale][routeKey]
  const identity = locale === 'ta' ? 'ஸ்ரீ தேவி கருமாரி அம்மன் சீட்டு நிதி' : 'Sri Devi Karumari Amman Chit Funds'
  const title = `${label} | ${identity}`
  return {
    title,
    description: locale === 'ta' ? `முன்னோட்டம்: ${label}. வெளியீட்டிற்கு முன் தகவலைச் சரிபார்க்கவும்.` : `Preview: ${label.toLowerCase()} for Sri Devi Karumari Amman Chit Funds. Verify information before publication.`,
    robots: { index: false, follow: false },
    alternates: {
      canonical: publicPath(locale, routeKey),
      languages: { en: publicPath('en', routeKey), ta: publicPath('ta', routeKey) },
    },
    openGraph: {
      title,
      description: locale === 'ta' ? 'முன்னோட்ட உள்ளடக்கம் மட்டும் — வெளியீட்டிற்கு முன் சரிபார்க்கவும்.' : 'Preview content only — verify information before publication.',
      images: [{ url: '/brand/sri-devi-karumari-amman-logo.jpeg', width: 256, height: 256, alt: 'Sri Devi Karumari Amman Chit Funds identity logo' }],
    },
    icons: { icon: '/brand/sri-devi-karumari-amman-logo.jpeg' },
  }
}
