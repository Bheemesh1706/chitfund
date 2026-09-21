import type { Metadata } from 'next'
import { routePaths } from '@/components/site/site-routes'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'

const labels: Record<PageRouteKey, string> = {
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
}

function publicPath(locale: PublicLocale, routeKey: PageRouteKey) {
  return `/${locale}${routePaths[routeKey]}`
}

/** Preview-only metadata. Production publication and origin remain release gates. */
export function publicPageMetadata(locale: PublicLocale, routeKey: PageRouteKey): Metadata {
  const title = `${labels[routeKey]} | Sri Karumari Amman Chit Funds`
  return {
    title,
    description: `Preview: ${labels[routeKey].toLowerCase()} for Sri Karumari Amman Chit Funds. Verify information before publication.`,
    robots: { index: false, follow: false },
    alternates: {
      canonical: publicPath(locale, routeKey),
      languages: { en: publicPath('en', routeKey), ta: publicPath('ta', routeKey) },
    },
    openGraph: {
      title,
      description: 'Preview content only — verify information before publication.',
      images: [{ url: '/brand/sri-karumari-amman-logo-preview.jpeg', width: 256, height: 256, alt: 'Sri Karumari Amman Chit Funds identity logo' }],
    },
    icons: { icon: '/brand/sri-karumari-amman-logo-preview.jpeg' },
  }
}
