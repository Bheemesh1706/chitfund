import type { PageRouteKey } from '@/server/route-registry'

export const SEED_PREVIEW_LABEL = 'Sample content — preview only'
export const FIXTURE_SOURCE = 'internal preview fixture; replace before launch'

export type Fixture = {
  collection: 'pages' | 'plans' | 'groups' | 'auctions' | 'branches' | 'faqs' | 'legal-documents' | 'media'
  stableKey: string
  data: Record<string, unknown>
  relationKeys?: Record<string, { collection: Fixture['collection']; stableKey: string }>
  /** Payload Local API upload shape; kept outside document data. */
  upload?: { data: Buffer; mimetype: 'image/png'; name: string; size: number }
}

const localized = <T>(en: T, ta: T) => ({ en, ta })
// A deterministic, valid 1×1 transparent PNG. The media fixture deliberately
// exercises Payload's upload path without fabricating a business image.
const previewMediaBytes = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScL5aQAAAABJRU5ErkJggg==', 'base64')
const governed = (stableKey: string) => ({
  stableKey,
  isMock: true,
  approvedForPreview: true,
  previewLabel: SEED_PREVIEW_LABEL,
  publicationTarget: 'preview',
  sourceReference: FIXTURE_SOURCE,
  verifiedAt: '2026-09-19T04:30:00.000Z',
  tamilReviewStatus: 'pending',
  legalReviewStatus: 'pending',
  publisherApproval: 'pending',
  approvalNotes: 'Preview fixture only. No legal, financial, Tamil, contact, or publication approval is implied.',
  _status: 'draft',
})
const governedGlobal = () => ({
  isMock: true,
  approvedForPreview: true,
  previewLabel: SEED_PREVIEW_LABEL,
  publicationTarget: 'preview',
  sourceReference: FIXTURE_SOURCE,
  tamilReviewStatus: 'pending',
  legalReviewStatus: 'pending',
  publisherApproval: 'pending',
  approvalNotes: 'Preview fixture only. No legal, financial, Tamil, contact, or publication approval is implied.',
  _status: 'draft',
})

const pageCopy: Record<PageRouteKey, readonly [string, string, string, string, 'education' | 'trust' | 'regulatory']> = {
  home: ['Welcome to Sri Devi Karumari Amman Chit Funds', 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ் வரவேற்பு', 'Sample public information for preview.', 'முன்னோட்டத்திற்கான மாதிரி பொது தகவல்.', 'education'],
  about: ['About our branch', 'எங்கள் கிளையைப் பற்றி', 'Sample branch history and values for preview.', 'முன்னோட்டத்திற்கான மாதிரி கிளை வரலாறும் மதிப்புகளும்.', 'trust'],
  'how-chits-work': ['How chits work', 'சிட் எவ்வாறு செயல்படுகிறது', 'A sample educational explanation; confirm terms at the branch.', 'மாதிரி கல்வி விளக்கம்; விதிமுறைகளை கிளையில் உறுதிப்படுத்தவும்.', 'education'],
  plans: ['Sample plan categories', 'மாதிரி திட்ட வகைகள்', 'Examples only. No group is open for subscription.', 'உதாரணங்கள் மட்டுமே. எந்தக் குழுவும் சந்தாவிற்கு திறக்கப்படவில்லை.', 'education'],
  'why-us': ['Why speak with us', 'ஏன் எங்களிடம் பேச வேண்டும்', 'Sample trust information pending verification.', 'சரிபார்ப்புக்காக காத்திருக்கும் மாதிரி நம்பிக்கைத் தகவல்.', 'trust'],
  auctions: ['Auction information', 'ஏலத் தகவல்', 'Sample auction notices for preview; confirm with the branch.', 'முன்னோட்டத்திற்கான மாதிரி ஏல அறிவிப்புகள்; கிளையுடன் உறுதிப்படுத்தவும்.', 'education'],
  'auctions-current': ['Current auction notices', 'தற்போதைய ஏல அறிவிப்புகள்', 'Sample status only; confirm any details with the branch.', 'மாதிரி நிலை மட்டும்; விவரங்களை கிளையுடன் உறுதிப்படுத்தவும்.', 'education'],
  'auctions-upcoming': ['Upcoming auction notices', 'வரவிருக்கும் ஏல அறிவிப்புகள்', 'Sample schedule only; not a confirmed public commitment.', 'மாதிரி அட்டவணை மட்டும்; உறுதிப்படுத்தப்பட்ட பொது உறுதிமொழி அல்ல.', 'education'],
  branch: ['Thiruverkadu branch', 'திருவேற்காடு கிளை', 'Sample branch details. Contact and directions remain pending verification.', 'மாதிரி கிளை விவரங்கள். தொடர்பும் வழிகாட்டுதலும் சரிபார்ப்புக்காக காத்திருக்கின்றன.', 'trust'],
  faqs: ['Frequently asked questions', 'அடிக்கடி கேட்கப்படும் கேள்விகள்', 'Sample answers for preview; speak with the branch for confirmed details.', 'முன்னோட்டத்திற்கான மாதிரி பதில்கள்; உறுதிப்படுத்தப்பட்ட விவரங்களுக்கு கிளையுடன் பேசவும்.', 'education'],
  contact: ['Contact the branch', 'கிளையை தொடர்புகொள்ளவும்', 'Contact details are pending verification; this preview has no outbound contact action.', 'தொடர்பு விவரங்கள் சரிபார்ப்புக்காக காத்திருக்கின்றன; இந்த முன்னோட்டத்தில் வெளிப்புற தொடர்பு நடவடிக்கை இல்லை.', 'trust'],
  'legal-privacy': ['Privacy notice', 'தனியுரிமை அறிவிப்பு', 'Sample legal placeholder-free preview copy pending legal review.', 'சட்ட மதிப்பாய்வுக்காக காத்திருக்கும் மாதிரி சட்ட முன்னோட்ட உரை.', 'regulatory'],
  'legal-terms': ['Terms', 'விதிமுறைகள்', 'Sample legal preview copy pending legal review.', 'சட்ட மதிப்பாய்வுக்காக காத்திருக்கும் மாதிரி சட்ட முன்னோட்ட உரை.', 'regulatory'],
  'legal-grievance': ['Grievance information', 'குறைதீர் தகவல்', 'Sample grievance preview copy pending legal review.', 'சட்ட மதிப்பாய்வுக்காக காத்திருக்கும் மாதிரி குறைதீர் முன்னோட்ட உரை.', 'regulatory'],
  'legal-accessibility': ['Accessibility statement', 'அணுகல்தன்மை அறிக்கை', 'Sample accessibility preview copy pending approval.', 'ஒப்புதலுக்காக காத்திருக்கும் மாதிரி அணுகல்தன்மை முன்னோட்ட உரை.', 'regulatory'],
  'legal-regulatory-disclosures': ['Regulatory disclosures', 'ஒழுங்குமுறை வெளிப்படுத்தல்கள்', 'Sample regulatory preview copy pending legal and Tamil review.', 'சட்ட மற்றும் தமிழ் மதிப்பாய்வுக்காக காத்திருக்கும் மாதிரி ஒழுங்குமுறை முன்னோட்ட உரை.', 'regulatory'],
}

export function createFixtures(referenceTime: string): Fixture[] {
  const reference = new Date(referenceTime)
  if (Number.isNaN(reference.getTime())) throw new Error('SEED_REFERENCE_TIME must be a valid ISO date')
  const at = (minutes: number) => new Date(reference.getTime() + minutes * 60_000).toISOString()
  const pages = (Object.entries(pageCopy) as [PageRouteKey, (typeof pageCopy)[PageRouteKey]][]).map(([slug, [enTitle, taTitle, enDescription, taDescription, contentClassification]]) => ({
    collection: 'pages' as const,
    stableKey: `page:${slug}`,
    data: { slug, title: localized(enTitle, taTitle), description: localized(enDescription, taDescription), contentClassification, blocks: localized([{ type: 'notice', text: SEED_PREVIEW_LABEL }], [{ type: 'notice', text: 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும்' }]), seo: localized({ title: enTitle, description: enDescription }, { title: taTitle, description: taDescription }), ...governed(`page:${slug}`) },
  }))
  const plans: Fixture[] = [
    ['monthly-savings', 'starting', 'Monthly savings sample', 'மாதாந்திர சேமிப்பு மாதிரி'],
    ['planned-expense', 'regular', 'Planned expense sample', 'திட்டமிட்ட செலவு மாதிரி'],
    ['general', 'flexible', 'General planning sample', 'பொது திட்டமிடல் மாதிரி'],
  ].map(([goal, comfort, en, ta], index) => ({ collection: 'plans', stableKey: `plan:sample-${index + 1}`, data: { name: localized(en, ta), goal, comfort, summary: localized(`${SEED_PREVIEW_LABEL}. Illustrative only; no subscription is open.`, 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும். விளக்கத்திற்காக மட்டும்; சந்தா திறக்கப்படவில்லை.'), sampleStatus: 'sample', frequency: localized('Illustrative monthly cycle', 'விளக்கத்திற்கான மாதாந்திர சுழற்சி'), duration: localized('Pending verification', 'சரிபார்ப்புக்காக காத்திருக்கிறது'), enquiryContext: localized('Sample plan context', 'மாதிரி திட்ட சூழல்'), ...governed(`plan:sample-${index + 1}`) } }))
  const groups: Fixture[] = plans.map((plan, index) => ({ collection: 'groups', stableKey: `group:sample-${index + 1}`, relationKeys: { plan: { collection: 'plans', stableKey: plan.stableKey } }, data: { publicReference: `SAMPLE-GROUP-${index + 1}`, publicStatus: 'sample', displayAttributes: localized({ label: SEED_PREVIEW_LABEL }, { label: 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும்' }), ...governed(`group:sample-${index + 1}`) } }))
  const branch: Fixture = { collection: 'branches', stableKey: 'branch:thiruverkadu-preview', data: { name: localized('Thiruverkadu branch — preview', 'திருவேற்காடு கிளை — முன்னோட்டம்'), locality: localized('Thiruverkadu, Chennai', 'திருவேற்காடு, சென்னை'), addressLines: localized([{ line: 'Sample address — verify before launch' }], [{ line: 'மாதிரி முகவரி — வெளியீட்டிற்கு முன் சரிபார்க்கவும்' }]), directionsStatus: 'pending', contactStatus: 'pending', ...governed('branch:thiruverkadu-preview') } }
  const faqs: Fixture[] = ['What is a chit fund?', 'Why are sample plans shown?', 'Are groups open now?', 'How are auctions listed?', 'How can details be confirmed?', 'Why is Tamil content pending?'].map((question, index) => ({ collection: 'faqs', stableKey: `faq:sample-${index + 1}`, data: { question: localized(question, `மாதிரி கேள்வி ${index + 1}`), answer: localized(`${SEED_PREVIEW_LABEL}. Confirm regulated or financial details with the branch.`, 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும். ஒழுங்குமுறை அல்லது நிதி விவரங்களை கிளையுடன் உறுதிப்படுத்தவும்.'), category: localized('Preview', 'முன்னோட்டம்'), sortOrder: index + 1, ...governed(`faq:sample-${index + 1}`) } }))
  const legalKinds = ['privacy', 'terms', 'grievance', 'accessibility', 'regulatory-disclosures'] as const
  const legal: Fixture[] = legalKinds.map((kind) => ({ collection: 'legal-documents', stableKey: `legal:${kind}`, data: { kind, title: localized(`${kind} — preview`, `${kind} — முன்னோட்டம்`), body: localized(`${SEED_PREVIEW_LABEL}. This document is not legally approved and must be replaced before launch.`, 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும். இந்த ஆவணம் சட்ட அங்கீகாரம் பெறவில்லை; வெளியீட்டிற்கு முன் மாற்றப்பட வேண்டும்.'), documentStatus: 'pending', ...governed(`legal:${kind}`) } }))
  const media: Fixture = { collection: 'media', stableKey: 'media:preview-emblem-metadata', data: { stableKey: 'media:preview-emblem-metadata', alt: localized('Sample preview emblem metadata', 'மாதிரி முன்னோட்ட சின்ன விவரங்கள்'), caption: localized(SEED_PREVIEW_LABEL, 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும்'), isMock: true, approvedForPreview: true, previewLabel: SEED_PREVIEW_LABEL, publicationTarget: 'preview', sourceReference: FIXTURE_SOURCE, publisherApproval: 'pending', rightsStatus: 'pending' }, upload: { data: previewMediaBytes, mimetype: 'image/png', name: 'preview-media-fixture.png', size: previewMediaBytes.length } }
  const auctionSpec: readonly [string, number, 'scheduled' | 'in_progress' | 'completed' | 'postponed' | 'cancelled', number, string?][] = [
    ['current-scheduled', 30, 'scheduled', 0], ['in-progress', -15, 'in_progress', -5], ['completed', -120, 'completed', -110], ['upcoming-one', 1440, 'scheduled', 0], ['upcoming-two', 2880, 'scheduled', 0], ['postponed', -60, 'postponed', -10, 'Sample postponement notice; contact verification pending.'], ['cancelled', -90, 'cancelled', -15, 'Sample cancellation notice; no replacement date is implied.'], ['expired', -180, 'scheduled', -170],
  ]
  const auctions: Fixture[] = auctionSpec.map(([key, scheduledOffset, status, updatedOffset, correction], index) => ({ collection: 'auctions', stableKey: `auction:${key}`, relationKeys: { group: { collection: 'groups', stableKey: groups[index % groups.length].stableKey }, branch: { collection: 'branches', stableKey: branch.stableKey } }, data: { scheduledAt: at(scheduledOffset), auctionStatus: status, publicVenueLabel: localized('Preview venue — verification pending', 'முன்னோட்ட இடம் — சரிபார்ப்புக்காக காத்திருக்கிறது'), lastUpdatedAt: at(updatedOffset), correctionText: correction ? localized(correction, 'மாதிரி திருத்த அறிவிப்பு; கிளையுடன் உறுதிப்படுத்தவும்.') : undefined, originalScheduledAt: correction ? at(scheduledOffset - 30) : undefined, freshnessThresholdMinutes: 60, verifiedContactAvailable: false, publiclyVisibleUntil: at(status === 'cancelled' || status === 'postponed' ? 10_080 : 4_320), ...governed(`auction:${key}`) } }))
  return [...pages, ...plans, ...groups, branch, ...faqs, ...legal, media, ...auctions]
}

export function createGlobalFixtures() {
  return [{ slug: 'site-settings' as const, data: { businessDisplayName: localized('Sri Devi Karumari Amman Chit Funds — preview', 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ் — முன்னோட்டம்'), demoBanner: localized('Sample content preview. Contact, legal and Tamil details require approval before launch.', 'மாதிரி உள்ளடக்க முன்னோட்டம். தொடர்பு, சட்ட மற்றும் தமிழ் விவரங்கள் வெளியீட்டிற்கு முன் ஒப்புதல் பெற வேண்டும்.'), defaultLocale: 'en', timezone: 'Asia/Kolkata', previewMode: true, verifiedContactStatus: 'pending', seoDefaults: localized({ titleSuffix: 'Preview', description: 'Sample preview content only.' }, { titleSuffix: 'முன்னோட்டம்', description: 'மாதிரி முன்னோட்ட உள்ளடக்கம் மட்டும்.' }), ...governedGlobal() } }, { slug: 'navigation' as const, data: { primaryItems: localized([{ label: 'Home', routeKey: 'home' }, { label: 'How chits work', routeKey: 'how-chits-work' }, { label: 'Plans', routeKey: 'plans' }, { label: 'Auctions', routeKey: 'auctions' }], [{ label: 'முகப்பு', routeKey: 'home' }, { label: 'சிட் செயல்முறை', routeKey: 'how-chits-work' }, { label: 'திட்டங்கள்', routeKey: 'plans' }, { label: 'ஏலங்கள்', routeKey: 'auctions' }]), helpItems: localized([{ label: 'FAQs', routeKey: 'faqs' }, { label: 'Contact', routeKey: 'contact' }], [{ label: 'கேள்விகள்', routeKey: 'faqs' }, { label: 'தொடர்பு', routeKey: 'contact' }]), footerItems: localized([{ label: 'Privacy', routeKey: 'legal-privacy' }, { label: 'Accessibility', routeKey: 'legal-accessibility' }], [{ label: 'தனியுரிமை', routeKey: 'legal-privacy' }, { label: 'அணுகல்தன்மை', routeKey: 'legal-accessibility' }]), ...governedGlobal() } }]
}
