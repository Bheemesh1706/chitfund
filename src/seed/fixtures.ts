import type { PageRouteKey } from '@/server/route-registry'

export const SEED_PREVIEW_LABEL = 'Sample content — preview only'
export const FIXTURE_SOURCE = 'internal preview fixture; replace before launch'
export const OWNER_DRAFT_SOURCE = 'owner-supplied business draft dated 8 November 2026; supporting evidence and publication approval pending'
export const OWNER_CONFIRMED_SOURCE = 'owner-confirmed business facts, chat and office signboard photo dated 19 November 2026; supporting records and publication approval pending'
export const DIRECTIONS_URL = 'https://maps.app.goo.gl/WvPpFNKZD6A5xLAB7' // TEMPORARY: replace after Google Business listing approval
export const INCORPORATION_SOURCE = 'owner-supplied MCA Certificate of Incorporation dated 8 December 2025; inspected 9 November 2026; not a sector licence'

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
  home: ['Welcome to Sri Devi Karumari Amman Chit Funds', 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ் வரவேற்பு', 'Learn about our Thiruverkadu services and confirm current group information with the branch.', 'திருவேற்காடு சேவைகளைப் பற்றி அறிந்து, தற்போதைய குழு விவரங்களை கிளையுடன் உறுதிப்படுத்தவும்.', 'education'],
  about: ['About our company', 'எங்கள் நிறுவனத்தைப் பற்றி', 'Verified company-registration facts and owner-provided history are shown separately.', 'சரிபார்க்கப்பட்ட நிறுவனப் பதிவு தகவலும் உரிமையாளர் வழங்கிய வரலாறும் தனித்தனியாகக் காட்டப்படுகின்றன.', 'trust'],
  'how-chits-work': ['How chits work', 'சிட் எவ்வாறு செயல்படுகிறது', 'A sample educational explanation; confirm terms at the branch.', 'மாதிரி கல்வி விளக்கம்; விதிமுறைகளை கிளையில் உறுதிப்படுத்தவும்.', 'education'],
  plans: ['Owner-supplied plan examples', 'உரிமையாளர் வழங்கிய திட்ட உதாரணங்கள்', 'Draft monthly contribution and stated chit-value combinations. No group is shown as open for subscription.', 'வரைவு மாதாந்திர பங்களிப்பு மற்றும் குறிப்பிடப்பட்ட சீட்டு மதிப்பு சேர்க்கைகள். எந்தக் குழுவும் சந்தாவிற்கு திறந்ததாகக் காட்டப்படவில்லை.', 'education'],
  'why-us': ['What to verify before choosing us', 'எங்களைத் தேர்வு செய்வதற்கு முன் சரிபார்க்க வேண்டியவை', 'Registration evidence is separated from owner-provided service claims that still require verification.', 'பதிவு ஆதாரம் மற்றும் இன்னும் சரிபார்க்க வேண்டிய உரிமையாளர் சேவை கூற்றுகள் தனித்தனியாகக் காட்டப்படுகின்றன.', 'trust'],
  auctions: ['Auction information', 'ஏலத் தகவல்', 'Sample auction notices for preview; confirm with the branch.', 'முன்னோட்டத்திற்கான மாதிரி ஏல அறிவிப்புகள்; கிளையுடன் உறுதிப்படுத்தவும்.', 'education'],
  'auctions-current': ['Current auction notices', 'தற்போதைய ஏல அறிவிப்புகள்', 'Sample status only; confirm any details with the branch.', 'மாதிரி நிலை மட்டும்; விவரங்களை கிளையுடன் உறுதிப்படுத்தவும்.', 'education'],
  'auctions-upcoming': ['Upcoming auction notices', 'வரவிருக்கும் ஏல அறிவிப்புகள்', 'Sample schedule only; not a confirmed public commitment.', 'மாதிரி அட்டவணை மட்டும்; உறுதிப்படுத்தப்பட்ட பொது உறுதிமொழி அல்ல.', 'education'],
  branch: ['Thiruverkadu office', 'திருவேற்காடு அலுவலகம்', 'Our Thiruverkadu office is open to walk-ins from Monday to Saturday. A directions link is provided.', 'எங்கள் திருவேற்காடு அலுவலகத்திற்கு திங்கள் முதல் சனி வரை நேரில் வரலாம். வழிகாட்டுதல் இணைப்பு வழங்கப்பட்டுள்ளது.', 'trust'],
  faqs: ['Frequently asked questions', 'அடிக்கடி கேட்கப்படும் கேள்விகள்', 'Sample answers for preview; speak with the branch for confirmed details.', 'முன்னோட்டத்திற்கான மாதிரி பதில்கள்; உறுதிப்படுத்தப்பட்ட விவரங்களுக்கு கிளையுடன் பேசவும்.', 'education'],
  contact: ['Contact the branch', 'கிளையை தொடர்புகொள்ளவும்', 'Call or email the office, or visit during office hours. Enquiries sent through this preview form are only stored for staff review.', 'அலுவலகத்தை அழைக்கவும், மின்னஞ்சல் அனுப்பவும் அல்லது அலுவலக நேரத்தில் நேரில் வரவும். இந்த முன்னோட்டப் படிவத்தின் விசாரணைகள் பணியாளர் பார்வைக்காக மட்டுமே சேமிக்கப்படும்.', 'trust'],
  'legal-privacy': ['Privacy notice', 'தனியுரிமை அறிவிப்பு', 'Sample legal placeholder-free preview copy pending legal review.', 'சட்ட மதிப்பாய்வுக்காக காத்திருக்கும் மாதிரி சட்ட முன்னோட்ட உரை.', 'regulatory'],
  'legal-terms': ['Terms', 'விதிமுறைகள்', 'Sample legal preview copy pending legal review.', 'சட்ட மதிப்பாய்வுக்காக காத்திருக்கும் மாதிரி சட்ட முன்னோட்ட உரை.', 'regulatory'],
  'legal-grievance': ['Grievance information', 'குறைதீர் தகவல்', 'Sample grievance preview copy pending legal review.', 'சட்ட மதிப்பாய்வுக்காக காத்திருக்கும் மாதிரி குறைதீர் முன்னோட்ட உரை.', 'regulatory'],
  'legal-accessibility': ['Accessibility statement', 'அணுகல்தன்மை அறிக்கை', 'Sample accessibility preview copy pending approval.', 'ஒப்புதலுக்காக காத்திருக்கும் மாதிரி அணுகல்தன்மை முன்னோட்ட உரை.', 'regulatory'],
  'legal-regulatory-disclosures': ['Regulatory disclosures', 'ஒழுங்குமுறை வெளிப்படுத்தல்கள்', 'Sample regulatory preview copy pending legal and Tamil review.', 'சட்ட மற்றும் தமிழ் மதிப்பாய்வுக்காக காத்திருக்கும் மாதிரி ஒழுங்குமுறை முன்னோட்ட உரை.', 'regulatory'],
}

type PageBlockCopy = { en: string[]; ta: string[]; sourceReference: string }
const pageBlocks: Partial<Record<PageRouteKey, PageBlockCopy>> = {
  home: {
    en: ['Company registration is verified from the incorporation certificate. Current services, groups and availability still require branch confirmation.'],
    ta: ['நிறுவனப் பதிவு, நிறுவனச் சான்றிதழிலிருந்து சரிபார்க்கப்பட்டது. தற்போதைய சேவைகள், குழுக்கள் மற்றும் கிடைப்பை கிளையுடன் உறுதிப்படுத்த வேண்டும்.'],
    sourceReference: INCORPORATION_SOURCE,
  },
  about: {
    en: [
      'Verified registration: Sri Devi Karumari Amman Chit Funds Private Limited was incorporated on 8 December 2025 under the Companies Act, 2013. CIN: U64990TN2025PTC186839.',
      'Owner-provided history draft: informal chit activity is stated to have begun in January 2001 among friends and relatives with ₹1,000 monthly contributions over 20 months for a stated ₹20,000 chit value.',
      'The owners report more than 10 batches, more than 500 customers and support for entrepreneurs and homemakers. These figures require supporting records and approval before production publication.',
    ],
    ta: [
      'சரிபார்க்கப்பட்ட பதிவு: ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ் பிரைவேட் லிமிடெட் நிறுவனம் 8 டிசம்பர் 2025 அன்று நிறுவனங்கள் சட்டம், 2013-ன் கீழ் பதிவு செய்யப்பட்டது. CIN: U64990TN2025PTC186839.',
      'உரிமையாளர் வழங்கிய வரலாற்று வரைவு: நண்பர்கள் மற்றும் உறவினர்களுடன் ஜனவரி 2001-ல் மாதம் ₹1,000 வீதம் 20 மாதங்களுக்கு ₹20,000 எனக் குறிப்பிடப்பட்ட சீட்டு மதிப்புடன் முறைசாரா செயல்பாடு தொடங்கியதாக தெரிவிக்கப்பட்டுள்ளது.',
      '10-க்கும் மேற்பட்ட தொகுதிகள், 500-க்கும் மேற்பட்ட வாடிக்கையாளர்கள் மற்றும் தொழில் முனைவோர், இல்லத்தரசிகளுக்கு ஆதரவு வழங்கியதாக உரிமையாளர்கள் தெரிவித்துள்ளனர். உற்பத்தி வெளியீட்டிற்கு முன் ஆதாரப் பதிவுகளும் ஒப்புதலும் தேவை.',
    ],
    sourceReference: `${INCORPORATION_SOURCE}; ${OWNER_DRAFT_SOURCE}`,
  },
  plans: {
    en: ['The plan figures below are owner-supplied drafts for content review. They are not open-group notices or offers. Each group has 20 members and runs for 20 months. Group size, auction method, foreman commission, joining documents and prize-winner security were confirmed by the owner on 19 November 2026 and await publication approval. Agreement particulars, commencement dates and availability remain pending.'],
    ta: ['கீழே உள்ள திட்ட எண்கள் உள்ளடக்க மதிப்பாய்விற்காக உரிமையாளர் வழங்கிய வரைவுகள். இவை திறந்த குழு அறிவிப்புகள் அல்லது சலுகைகள் அல்ல. ஒவ்வொரு குழுவிலும் 20 உறுப்பினர்கள்; காலம் 20 மாதங்கள். குழு அளவு, ஏல முறை, நடத்துநர் கமிஷன், சேர்வதற்கான ஆவணங்கள் மற்றும் சீட்டு பெறுபவரின் உத்தரவாதம் ஆகியவற்றை உரிமையாளர் 19 நவம்பர் 2026 அன்று உறுதிப்படுத்தினார்; வெளியீட்டு ஒப்புதல் நிலுவையில் உள்ளது. ஒப்பந்த விவரங்கள், தொடக்கத் தேதிகள் மற்றும் கிடைப்பு இன்னும் நிலுவையில் உள்ளன.'],
    sourceReference: `${OWNER_DRAFT_SOURCE}; ${OWNER_CONFIRMED_SOURCE}`,
  },
  'why-us': {
    en: [
      'Owner-provided claims awaiting evidence: more than 25 years of experience, settlement within two weeks, no defaulters and transparent auctions. These statements are not approved as public performance claims yet.',
      'The incorporation certificate confirms company formation only. It explicitly does not constitute a licence or permission to conduct sector-regulated business or solicit funds from the public.',
    ],
    ta: [
      'ஆதாரம் நிலுவையில் உள்ள உரிமையாளர் கூற்றுகள்: 25 ஆண்டுகளுக்கு மேற்பட்ட அனுபவம், இரண்டு வாரங்களுக்குள் தொகை வழங்குதல், தவறுபவர்கள் இல்லை மற்றும் வெளிப்படையான ஏலங்கள். இவை இன்னும் பொது செயல்திறன் கூற்றுகளாக அங்கீகரிக்கப்படவில்லை.',
      'நிறுவனச் சான்றிதழ் நிறுவன உருவாக்கத்தை மட்டும் உறுதிப்படுத்துகிறது. துறை ஒழுங்குமுறை வணிகத்தை நடத்த அல்லது பொதுமக்களிடமிருந்து நிதி கோருவதற்கான உரிமம் அல்லது அனுமதி அல்ல என்று அது தெளிவாகக் குறிப்பிடுகிறது.',
    ],
    sourceReference: `${INCORPORATION_SOURCE}; ${OWNER_DRAFT_SOURCE}`,
  },
}

const planDrafts = [
  { monthly: '₹5,000', value: '₹1 lakh', taValue: '₹1 லட்சம்', goal: 'monthly-savings', comfort: 'starting' },
  { monthly: '₹10,000', value: '₹2 lakh', taValue: '₹2 லட்சம்', goal: 'monthly-savings', comfort: 'starting' },
  { monthly: '₹15,000', value: '₹3 lakh', taValue: '₹3 லட்சம்', goal: 'planned-expense', comfort: 'regular' },
  { monthly: '₹20,000', value: '₹4 lakh', taValue: '₹4 லட்சம்', goal: 'planned-expense', comfort: 'regular' },
  { monthly: '₹25,000', value: '₹5 lakh', taValue: '₹5 லட்சம்', goal: 'planned-expense', comfort: 'regular' },
  { monthly: '₹40,000', value: '₹8 lakh', taValue: '₹8 லட்சம்', goal: 'general', comfort: 'flexible' },
  { monthly: '₹50,000', value: '₹10 lakh', taValue: '₹10 லட்சம்', goal: 'general', comfort: 'flexible' },
  { monthly: '₹60,000', value: '₹12 lakh', taValue: '₹12 லட்சம்', goal: 'general', comfort: 'flexible' },
  { monthly: '₹70,000', value: '₹14 lakh', taValue: '₹14 லட்சம்', goal: 'general', comfort: 'flexible' },
  { monthly: '₹1,00,000', value: '₹20 lakh', taValue: '₹20 லட்சம்', goal: 'general', comfort: 'flexible' },
] as const

export function createFixtures(referenceTime: string): Fixture[] {
  const reference = new Date(referenceTime)
  if (Number.isNaN(reference.getTime())) throw new Error('SEED_REFERENCE_TIME must be a valid ISO date')
  const at = (minutes: number) => new Date(reference.getTime() + minutes * 60_000).toISOString()
  const pages = (Object.entries(pageCopy) as [PageRouteKey, (typeof pageCopy)[PageRouteKey]][]).map(([slug, [enTitle, taTitle, enDescription, taDescription, contentClassification]]) => ({
    collection: 'pages' as const,
    stableKey: `page:${slug}`,
    data: { slug, title: localized(enTitle, taTitle), description: localized(enDescription, taDescription), contentClassification, blocks: localized((pageBlocks[slug]?.en ?? [SEED_PREVIEW_LABEL]).map((text) => ({ type: 'notice', text })), (pageBlocks[slug]?.ta ?? ['மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும்']).map((text) => ({ type: 'notice', text }))), seo: localized({ title: enTitle, description: enDescription }, { title: taTitle, description: taDescription }), ...governed(`page:${slug}`), sourceReference: pageBlocks[slug]?.sourceReference ?? FIXTURE_SOURCE },
  }))
  const plans: Fixture[] = planDrafts.map(({ monthly, value, taValue, goal, comfort }, index) => ({ collection: 'plans', stableKey: `plan:sample-${index + 1}`, data: { name: localized(`${value} chit — owner draft`, `${taValue} சீட்டு — உரிமையாளர் வரைவு`), goal, comfort, summary: localized(`${monthly} per month for 20 months with 20 members; stated chit value ${value}. Owner-supplied draft only; no subscription is open.`, `20 உறுப்பினர்களுடன் 20 மாதங்களுக்கு மாதம் ${monthly}; குறிப்பிடப்பட்ட சீட்டு மதிப்பு ${taValue}. உரிமையாளர் வழங்கிய வரைவு மட்டும்; சந்தா திறக்கப்படவில்லை.`), sampleStatus: 'pending', frequency: localized(`${monthly} monthly — draft`, `மாதம் ${monthly} — வரைவு`), duration: localized('20 months — draft', '20 மாதங்கள் — வரைவு'), groupSize: localized('20 members per group', 'ஒரு குழுவில் 20 உறுப்பினர்கள்'), auctionMethod: localized('Auction held at the office and online. The auction day varies by group.', 'ஏலம் அலுவலகத்திலும் ஆன்லைனிலும் நடைபெறும். ஏல நாள் குழுவைப் பொறுத்து மாறுபடும்.'), commissionCharges: localized('Foreman commission: 5% of the chit value.', 'சீட்டு நடத்துநர் கமிஷன்: சீட்டு மதிப்பில் 5%.'), securityEligibility: localized('Joining requires Aadhaar and PAN. A prize-winning member provides a guarantor and a signed promissory note.', 'சேர்வதற்கு ஆதார் மற்றும் பான் தேவை. சீட்டு பெறும் உறுப்பினர் ஒரு ஜாமீன்தாரரையும் கையொப்பமிட்ட உறுதிமொழிப் பத்திரத்தையும் வழங்க வேண்டும்.'), enquiryContext: localized(`Owner-supplied ${value} draft; branch verification required`, `உரிமையாளர் வழங்கிய ${taValue} வரைவு; கிளை சரிபார்ப்பு தேவை`), ...governed(`plan:sample-${index + 1}`), sourceReference: `${OWNER_DRAFT_SOURCE}; ${OWNER_CONFIRMED_SOURCE}`, approvalNotes: 'Owner-confirmed figures and terms (19 Nov 2026), not yet approved for publication. No open group, agreement particulars, commencement date or availability is approved. Owner states no late-payment penalty applies currently; publish nothing about penalties. Tamil text needs native review.' } }))
  const groups: Fixture[] = plans.map((plan, index) => ({ collection: 'groups', stableKey: `group:sample-${index + 1}`, relationKeys: { plan: { collection: 'plans', stableKey: plan.stableKey } }, data: { publicReference: `SAMPLE-GROUP-${index + 1}`, publicStatus: 'sample', displayAttributes: localized({ label: SEED_PREVIEW_LABEL }, { label: 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும்' }), ...governed(`group:sample-${index + 1}`) } }))
  const branch: Fixture = { collection: 'branches', stableKey: 'branch:thiruverkadu-preview', data: { name: localized('Thiruverkadu office', 'திருவேற்காடு அலுவலகம்'), locality: localized('Thiruverkadu, Chennai 600077', 'திருவேற்காடு, சென்னை 600077'), addressLines: localized([{ line: 'Shop No. 6, Commercial Building' }, { line: 'VGN Temple Town, Sivan Kovil Street' }, { line: 'Thiruverkadu, Chennai – 600077' }], [{ line: 'கடை எண்.6, வணிக வளாகம்' }, { line: 'VGN டெம்பிள் டவுன், சிவன் கோவில் தெரு' }, { line: 'திருவேற்காடு, சென்னை – 600077' }]), phone: '+91 97901 93052', email: 'devikarumariamman.chit@gmail.com', openingHours: localized('Monday to Saturday, 10:00 am to 7:00 pm; closed on Sunday', 'திங்கள் முதல் சனி வரை, காலை 10:00 முதல் மாலை 7:00 வரை; ஞாயிற்றுக்கிழமை விடுமுறை'), directionsUrl: DIRECTIONS_URL, directionsStatus: 'available', contactStatus: 'verified', ...governed('branch:thiruverkadu-preview'), sourceReference: OWNER_CONFIRMED_SOURCE, approvalNotes: 'Owner-confirmed office address (English; Tamil from the signboard), phone, email and opening hours. The MCA registered office (A105, VGN Temple Town) is a separate fact kept in the evidence ledger only. Directions use the owner-supplied TEMPORARY Google Maps link (19 Nov 2026); replace it with the real link after the Google Business listing is approved. Tamil link label needs native review. No WhatsApp link by owner instruction. Tamil hours text needs native review.' } }
  const faqDrafts = [
    ['When was the company incorporated?', 'நிறுவனம் எப்போது பதிவு செய்யப்பட்டது?', 'The MCA incorporation certificate records 8 December 2025. This confirms company formation, not a chit-fund sector licence.', 'MCA நிறுவனச் சான்றிதழ் 8 டிசம்பர் 2025 எனப் பதிவு செய்கிறது. இது நிறுவன உருவாக்கத்தை உறுதிப்படுத்துகிறது; சீட்டு நிதித் துறை உரிமம் அல்ல.', INCORPORATION_SOURCE],
    ['Did the business begin in 2001?', 'வணிகம் 2001-ல் தொடங்கியதா?', 'The owners state that informal activity began in January 2001 among friends and relatives. Supporting records and publication approval are pending.', 'நண்பர்கள் மற்றும் உறவினர்களுடன் ஜனவரி 2001-ல் முறைசாரா செயல்பாடு தொடங்கியதாக உரிமையாளர்கள் தெரிவித்துள்ளனர். ஆதாரப் பதிவுகளும் வெளியீட்டு ஒப்புதலும் நிலுவையில் உள்ளன.', OWNER_DRAFT_SOURCE],
    ['Are the displayed plan figures open for subscription?', 'காட்டப்படும் திட்ட எண்கள் சந்தாவிற்கு திறந்தவையா?', 'No. They are owner-supplied draft combinations for content review. A group must not be treated as open until its verified agreement, sanction and publication details are supplied.', 'இல்லை. அவை உள்ளடக்க மதிப்பாய்விற்காக உரிமையாளர் வழங்கிய வரைவு சேர்க்கைகள். சரிபார்க்கப்பட்ட ஒப்பந்தம், அனுமதி மற்றும் வெளியீட்டு விவரங்கள் வழங்கப்படும் வரை எந்தக் குழுவும் திறந்ததாகக் கருதப்படக்கூடாது.', OWNER_DRAFT_SOURCE],
    ['Is the incorporation certificate the chit licence?', 'நிறுவனச் சான்றிதழே சீட்டு உரிமமா?', 'No. The certificate itself says it is neither a licence nor permission to conduct regulated business or solicit funds. Separate sector evidence is still required.', 'இல்லை. ஒழுங்குமுறை வணிகம் நடத்த அல்லது பொதுமக்களிடமிருந்து நிதி கோருவதற்கான உரிமம் அல்லது அனுமதி அல்ல என்று சான்றிதழே குறிப்பிடுகிறது. தனியான துறை ஆதாரம் இன்னும் தேவை.', INCORPORATION_SOURCE],
    ['How will auction information be published?', 'ஏலத் தகவல் எவ்வாறு வெளியிடப்படும்?', 'Only dated, source-backed notices should be published after a named staff member verifies them. The final operating workflow is still pending.', 'பெயரிடப்பட்ட பணியாளர் சரிபார்த்த பிறகு தேதி மற்றும் ஆதாரத்துடன் கூடிய அறிவிப்புகள் மட்டுமே வெளியிடப்பட வேண்டும். இறுதி செயல்பாட்டு நடைமுறை இன்னும் நிலுவையில் உள்ளது.', OWNER_DRAFT_SOURCE],
    ['Are settlement and no-default claims approved?', 'தொகை வழங்கல் மற்றும் தவறுபவர்கள் இல்லை என்ற கூற்றுகள் அங்கீகரிக்கப்பட்டவையா?', 'Not yet. The two-week settlement and no-defaulter statements remain owner-provided claims until records, scope and legal wording are reviewed.', 'இன்னும் இல்லை. இரண்டு வாரங்களுக்குள் தொகை வழங்குதல் மற்றும் தவறுபவர்கள் இல்லை என்ற கூற்றுகள் பதிவுகள், வரம்பு மற்றும் சட்ட மொழி மதிப்பாய்வு செய்யப்படும் வரை உரிமையாளர் கூற்றுகளாகவே இருக்கும்.', OWNER_DRAFT_SOURCE],
  ] as const
  const faqs: Fixture[] = faqDrafts.map(([question, taQuestion, answer, taAnswer, sourceReference], index) => ({ collection: 'faqs', stableKey: `faq:sample-${index + 1}`, data: { question: localized(question, taQuestion), answer: localized(answer, taAnswer), category: localized('Content review', 'உள்ளடக்க மதிப்பாய்வு'), sortOrder: index + 1, ...governed(`faq:sample-${index + 1}`), sourceReference } }))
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
  return [{ slug: 'site-settings' as const, data: { businessDisplayName: localized('Sri Devi Karumari Amman Chit Funds — preview', 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ் — முன்னோட்டம்'), demoBanner: localized('Sample content preview. Legal and Tamil details and plan terms require approval before launch.', 'மாதிரி உள்ளடக்க முன்னோட்டம். சட்ட மற்றும் தமிழ் விவரங்கள் மற்றும் திட்ட விதிமுறைகள் வெளியீட்டிற்கு முன் ஒப்புதல் பெற வேண்டும்.'), defaultLocale: 'en', timezone: 'Asia/Kolkata', previewMode: true, verifiedContactStatus: 'verified', seoDefaults: localized({ titleSuffix: 'Preview', description: 'Sample preview content only.' }, { titleSuffix: 'முன்னோட்டம்', description: 'மாதிரி முன்னோட்ட உள்ளடக்கம் மட்டும்.' }), ...governedGlobal() } }, { slug: 'navigation' as const, data: { primaryItems: localized([{ label: 'Home', routeKey: 'home' }, { label: 'How chits work', routeKey: 'how-chits-work' }, { label: 'Plans', routeKey: 'plans' }, { label: 'Auctions', routeKey: 'auctions' }], [{ label: 'முகப்பு', routeKey: 'home' }, { label: 'சிட் செயல்முறை', routeKey: 'how-chits-work' }, { label: 'திட்டங்கள்', routeKey: 'plans' }, { label: 'ஏலங்கள்', routeKey: 'auctions' }]), helpItems: localized([{ label: 'FAQs', routeKey: 'faqs' }, { label: 'Contact', routeKey: 'contact' }], [{ label: 'கேள்விகள்', routeKey: 'faqs' }, { label: 'தொடர்பு', routeKey: 'contact' }]), footerItems: localized([{ label: 'Privacy', routeKey: 'legal-privacy' }, { label: 'Accessibility', routeKey: 'legal-accessibility' }], [{ label: 'தனியுரிமை', routeKey: 'legal-privacy' }, { label: 'அணுகல்தன்மை', routeKey: 'legal-accessibility' }]), ...governedGlobal() } }]
}
