import type { PageRouteKey } from '@/server/route-registry'
import { legalDrafts } from './legal-drafts'

export const SEED_PREVIEW_LABEL = 'Sample content — preview only'
export const FIXTURE_SOURCE = 'internal preview fixture; replace before launch'
export const OWNER_DRAFT_SOURCE = 'owner-supplied business draft dated 8 November 2026; supporting evidence and publication approval pending'
export const OWNER_CONFIRMED_SOURCE = 'owner-confirmed business facts, chat and office signboard photo dated 19 November 2026; supporting records and publication approval pending'
export const OWNER_ATTESTED_SOURCE = 'owner attestation dated 21 November 2026; supporting registers held by the owner and not supplied; publication approval pending'
export const OWNER_DECISION_GROUPS_SOURCE = 'owner decision dated 21 November 2026: three groups starting December 2026; publication approval pending'
export const OWNER_GRIEVANCE_SOURCE = 'owner decision dated 21 November 2026: Grievance Officer and contact route; draft pending CA legal review'
export const LEGAL_DRAFT_SOURCE = 'first legal draft written 21 November 2026 from owner-confirmed facts and the MCA certificate; pending CA legal review, native Tamil review and publisher approval'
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
/**
 * Records whose Tamil the native reviewer fully reviewed (D-079). Every record not listed seeds `pending`.
 * Rule: a record is listed only if every Tamil-bearing field of it that appears in the reviewer's checklist was marked OK;
 * a partly reviewed or unreviewed record stays `pending`. Review status is separate from legal and publisher approval.
 */
export const TAMIL_APPROVED_STABLE_KEYS: ReadonlySet<string> = new Set(['page:contact'])
const TAMIL_APPROVED_NOTES = 'Preview fixture only. Tamil reviewed by the native reviewer (D-079); no legal, financial, contact, or publication approval is implied.'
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
  about: ['About our company', 'எங்கள் நிறுவனத்தைப் பற்றி', 'Our company registration details and how our family chit tradition began.', 'எங்கள் நிறுவனப் பதிவு விவரங்களும் எங்கள் குடும்ப சீட்டு மரபு தொடங்கிய விதமும்.', 'trust'],
  'how-chits-work': ['How chits work', 'சீட்டு செயல்முறை', 'A simple guide to how a chit group works. Confirm the terms of any group at the branch.', 'சீட்டு குழு எவ்வாறு செயல்படுகிறது என்பதற்கான எளிய வழிகாட்டி. எந்தக் குழுவின் விதிமுறைகளையும் கிளையில் உறுதிப்படுத்தவும்.', 'education'],
  plans: ['Chit plans and examples', 'சீட்டுத் திட்டங்களும் உதாரணங்களும்', 'Three groups starting December 2026 have seats available — call to join. Other monthly contribution and chit-value combinations are examples only.', '2026 டிசம்பரில் தொடங்கும் மூன்று குழுக்களில் இடங்கள் உள்ளன — சேர அழைக்கவும். மற்ற மாதாந்திர பங்களிப்பு மற்றும் சீட்டு மதிப்பு சேர்க்கைகள் உதாரணங்கள் மட்டுமே.', 'education'],
  'why-us': ['What to check before choosing us', 'எங்களைத் தேர்வு செய்வதற்கு முன் பார்க்க வேண்டியவை', 'Our company registration, our family chit tradition and what to ask before you join.', 'எங்கள் நிறுவனப் பதிவு, எங்கள் குடும்ப சீட்டு மரபு மற்றும் சேர்வதற்கு முன் கேட்க வேண்டியவை.', 'trust'],
  auctions: ['Auction information', 'ஏலத் தகவல்', 'Notices for current and upcoming auctions; confirm details with the branch.', 'தற்போதைய மற்றும் வரவிருக்கும் ஏலங்களுக்கான அறிவிப்புகள்; விவரங்களை கிளையுடன் உறுதிப்படுத்தவும்.', 'education'],
  'auctions-current': ['Current auction notices', 'தற்போதைய ஏல அறிவிப்புகள்', 'Current auction status; confirm any details with the branch.', 'தற்போதைய ஏல நிலை; எந்த விவரத்தையும் கிளையுடன் உறுதிப்படுத்தவும்.', 'education'],
  'auctions-upcoming': ['Upcoming auction notices', 'வரவிருக்கும் ஏல அறிவிப்புகள்', 'Upcoming auction schedules; not a commitment, so confirm with the branch.', 'வரவிருக்கும் ஏல அட்டவணைகள்; இது உறுதிமொழி அல்ல, எனவே கிளையுடன் உறுதிப்படுத்தவும்.', 'education'],
  branch: ['Thiruverkadu office', 'திருவேற்காடு அலுவலகம்', 'Our Thiruverkadu office is open to walk-ins from Monday to Saturday. A directions link is provided.', 'எங்கள் திருவேற்காடு அலுவலகத்திற்கு திங்கள் முதல் சனி வரை நேரில் வரலாம். வழிகாட்டுதல் இணைப்பு வழங்கப்பட்டுள்ளது.', 'trust'],
  faqs: ['Frequently asked questions', 'அடிக்கடி கேட்கப்படும் கேள்விகள்', 'Answers to common questions; speak with the branch for confirmed details.', 'பொதுவான கேள்விகளுக்கான பதில்கள்; உறுதிப்படுத்தப்பட்ட விவரங்களுக்கு கிளையுடன் பேசவும்.', 'education'],
  contact: ['Contact the branch', 'கிளையை தொடர்புகொள்ளவும்', 'Call or email the office, or visit during office hours.', 'அலுவலகத்தை அழைக்கவும், மின்னஞ்சல் அனுப்பவும் அல்லது அலுவலக நேரத்தில் நேரில் வரவும்.', 'trust'],
  'legal-privacy': ['Privacy notice', 'தனியுரிமை அறிவிப்பு', 'How we collect, use and protect your personal information.', 'உங்கள் தனிப்பட்ட தகவலை நாங்கள் எவ்வாறு சேகரிக்கிறோம், பயன்படுத்துகிறோம், பாதுகாக்கிறோம் என்பது.', 'regulatory'],
  'legal-terms': ['Terms of use', 'பயன்பாட்டு விதிமுறைகள்', 'The terms for using this website and the information on it.', 'இந்த இணையதளத்தையும் அதிலுள்ள தகவலையும் பயன்படுத்துவதற்கான விதிமுறைகள்.', 'regulatory'],
  'legal-grievance': ['Grievance information', 'குறைதீர் தகவல்', 'How to raise a concern or complaint with us.', 'எங்களிடம் கவலை அல்லது புகாரை எவ்வாறு தெரிவிப்பது என்பது.', 'regulatory'],
  'legal-accessibility': ['Accessibility statement', 'அணுகல்தன்மை அறிக்கை', 'How we are working to make this website easy to use for everyone.', 'இந்த இணையதளத்தை அனைவரும் எளிதில் பயன்படுத்த நாங்கள் எவ்வாறு செயல்படுகிறோம் என்பது.', 'regulatory'],
  'legal-regulatory-disclosures': ['Regulatory disclosures', 'ஒழுங்குமுறை வெளிப்படுத்தல்கள்', 'Our company details and how chit funds are regulated.', 'எங்கள் நிறுவன விவரங்களும் சீட்டு நிதிகள் எவ்வாறு ஒழுங்குபடுத்தப்படுகின்றன என்பதும்.', 'regulatory'],
}

type PageBlockCopy = { en: string[]; ta: string[]; sourceReference: string }
const pageBlocks: Partial<Record<PageRouteKey, PageBlockCopy>> = {
  home: {
    en: ['Our company was incorporated on 8 December 2025. Please confirm current services, groups and availability with the branch.'],
    ta: ['எங்கள் நிறுவனம் 8 டிசம்பர் 2025 அன்று பதிவு செய்யப்பட்டது. தற்போதைய சேவைகள், குழுக்கள் மற்றும் இடங்கள் கிடைப்பதை கிளையுடன் உறுதிப்படுத்தவும்.'],
    sourceReference: INCORPORATION_SOURCE,
  },
  'how-chits-work': {
    en: ['Each of our groups has 20 members and runs for 20 months. Members contribute every month. An auction is held at the office and online, and the auction day varies by group.'],
    ta: ['எங்கள் ஒவ்வொரு குழுவிலும் 20 உறுப்பினர்கள்; காலம் 20 மாதங்கள். உறுப்பினர்கள் ஒவ்வொரு மாதமும் பங்களிக்கிறார்கள். ஏலம் அலுவலகத்திலும் ஆன்லைனிலும் நடைபெறும்; ஏல நாள் குழுவைப் பொறுத்து மாறுபடும்.'],
    sourceReference: OWNER_CONFIRMED_SOURCE,
  },
  about: {
    en: [
      'Company registration: Sri Devi Karumari Amman Chit Funds Private Limited was incorporated on 8 December 2025 under the Companies Act, 2013. CIN: U64990TN2025PTC186839.',
      'Family chit tradition since 2000, begun informally among friends and relatives. The company itself was incorporated on 8 December 2025, as stated above.',
      '500+ customers.',
    ],
    ta: [
      'நிறுவனப் பதிவு: ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ் பிரைவேட் லிமிடெட் நிறுவனம் 8 டிசம்பர் 2025 அன்று நிறுவனங்கள் சட்டம், 2013-ன் கீழ் பதிவு செய்யப்பட்டது. CIN: U64990TN2025PTC186839.',
      '2000 முதல் குடும்ப சீட்டு மரபு; நண்பர்கள் மற்றும் உறவினர்களிடையே முறைசாராத் தொடங்கியது. நிறுவனம் 8 டிசம்பர் 2025 அன்று பதிவு செய்யப்பட்டது (மேலே குறிப்பிட்டபடி).',
      '500+ வாடிக்கையாளர்கள்.',
    ],
    sourceReference: `${INCORPORATION_SOURCE}; ${OWNER_ATTESTED_SOURCE}`,
  },
  plans: {
    en: ['Three groups starting in December 2026 have seats available — call to join: ₹1,00,000 (₹5,000 a month), ₹3,00,000 (₹15,000 a month) and ₹20,00,000 (₹1,00,000 a month). The other plan figures below are examples only; they are not open groups or offers. Each group has 20 members and runs for 20 months. Group size, auction method, foreman commission, joining documents and prize-winner security are listed under each plan. The chit agreement you sign sets the final terms of your group.'],
    ta: ['2026 டிசம்பரில் தொடங்கும் மூன்று குழுக்களில் இடங்கள் உள்ளன — சேர அழைக்கவும்: ₹1,00,000 (மாதம் ₹5,000), ₹3,00,000 (மாதம் ₹15,000) மற்றும் ₹20,00,000 (மாதம் ₹1,00,000). கீழே உள்ள மற்ற திட்ட எண்கள் உதாரணங்கள் மட்டுமே; அவை திறந்த குழுக்கள் அல்லது சலுகைகள் அல்ல. ஒவ்வொரு குழுவிலும் 20 உறுப்பினர்கள்; காலம் 20 மாதங்கள். குழு அளவு, ஏல முறை, நடத்துநர் கமிஷன், சேர்வதற்கான ஆவணங்கள் மற்றும் சீட்டு பெறுபவரின் உத்தரவாதம் ஆகியவை ஒவ்வொரு திட்டத்தின் கீழும் கொடுக்கப்பட்டுள்ளன. நீங்கள் கையொப்பமிடும் சீட்டு ஒப்பந்தம் உங்கள் குழுவின் இறுதி விதிமுறைகளை நிர்ணயிக்கும்.'],
    sourceReference: `${OWNER_DRAFT_SOURCE}; ${OWNER_CONFIRMED_SOURCE}; ${OWNER_DECISION_GROUPS_SOURCE}`,
  },
  'why-us': {
    en: [
      'Family chit tradition since 2000 and 500+ customers.',
      'The incorporation certificate confirms company formation only. It explicitly does not constitute a licence or permission to conduct sector-regulated business or solicit funds from the public.',
    ],
    ta: [
      '2000 முதல் குடும்ப சீட்டு மரபு மற்றும் 500+ வாடிக்கையாளர்கள்.',
      'நிறுவனச் சான்றிதழ் நிறுவன உருவாக்கத்தை மட்டும் உறுதிப்படுத்துகிறது. துறை ஒழுங்குமுறை வணிகத்தை நடத்த அல்லது பொதுமக்களிடமிருந்து நிதி கோருவதற்கான உரிமம் அல்லது அனுமதி அல்ல என்று அது தெளிவாகக் குறிப்பிடுகிறது.',
    ],
    sourceReference: `${INCORPORATION_SOURCE}; ${OWNER_ATTESTED_SOURCE}; ${OWNER_DRAFT_SOURCE}`,
  },
}

/** Plans whose groups start December 2026 (owner decision 2026-11-21): ₹1 lakh, ₹3 lakh and ₹20 lakh. The other seven stay examples. */

const OPEN_GROUP_INDEXES: ReadonlySet<number> = new Set([0, 2, 9])
/** 1 December 2026 00:00 Asia/Kolkata; the public page renders month and year in that zone. */
const OPEN_GROUP_STARTS_ON = '2026-11-30T18:30:00.000Z'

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
    data: { slug, title: localized(enTitle, taTitle), description: localized(enDescription, taDescription), contentClassification, blocks: localized((pageBlocks[slug]?.en ?? []).map((text) => ({ type: 'notice', text })), (pageBlocks[slug]?.ta ?? []).map((text) => ({ type: 'notice', text }))), seo: localized({ title: enTitle, description: enDescription }, { title: taTitle, description: taDescription }), ...governed(`page:${slug}`), sourceReference: pageBlocks[slug]?.sourceReference ?? FIXTURE_SOURCE },
  }))
  const plans: Fixture[] = planDrafts.map(({ monthly, value, taValue, goal, comfort }, index) => ({ collection: 'plans', stableKey: `plan:sample-${index + 1}`, data: { name: OPEN_GROUP_INDEXES.has(index) ? localized(`${value} chit`, `${taValue} சீட்டு`) : localized(`${value} chit — example`, `${taValue} சீட்டு — உதாரணம்`), goal, comfort, summary: OPEN_GROUP_INDEXES.has(index) ? localized(`${monthly} per month for 20 months with 20 members; chit value ${value}. A group starting December 2026 has seats available — call to join.`, `20 உறுப்பினர்களுடன் 20 மாதங்களுக்கு மாதம் ${monthly}; சீட்டு மதிப்பு ${taValue}. 2026 டிசம்பரில் தொடங்கும் குழுவில் இடங்கள் உள்ளன — சேர அழைக்கவும்.`) : localized(`${monthly} per month for 20 months with 20 members; chit value ${value}. Example only; no group is open for this plan.`, `20 உறுப்பினர்களுடன் 20 மாதங்களுக்கு மாதம் ${monthly}; சீட்டு மதிப்பு ${taValue}. உதாரணம் மட்டும்; இந்தத் திட்டத்தில் திறந்த குழு எதுவும் இல்லை.`), sampleStatus: 'pending', frequency: localized(`${monthly} monthly`, `மாதம் ${monthly}`), duration: localized('20 months', '20 மாதங்கள்'), groupSize: localized('20 members per group', 'ஒரு குழுவில் 20 உறுப்பினர்கள்'), auctionMethod: localized('Auction held at the office and online. The auction day varies by group.', 'ஏலம் அலுவலகத்திலும் ஆன்லைனிலும் நடைபெறும். ஏல நாள் குழுவைப் பொறுத்து மாறுபடும்.'), commissionCharges: localized('Foreman commission: 5% of the chit value.', 'சீட்டு நடத்துநர் கமிஷன்: சீட்டு மதிப்பில் 5%.'), securityEligibility: localized('Joining requires Aadhaar and PAN. A prize-winning member provides a guarantor and a signed promissory note.', 'சேர்வதற்கு ஆதார் மற்றும் பான் தேவை. சீட்டு பெறும் உறுப்பினர் ஒரு ஜாமீன்தாரரையும் கையொப்பமிட்ட உறுதிமொழிப் பத்திரத்தையும் வழங்க வேண்டும்.'), enquiryContext: OPEN_GROUP_INDEXES.has(index) ? localized(`${value} chit, group starting December 2026`, `${taValue} சீட்டு, 2026 டிசம்பரில் தொடங்கும் குழு`) : localized(`${value} example plan; confirm details with the branch`, `${taValue} உதாரணத் திட்டம்; விவரங்களை கிளையுடன் உறுதிப்படுத்தவும்`), ...governed(`plan:sample-${index + 1}`), sourceReference: OPEN_GROUP_INDEXES.has(index) ? `${OWNER_DRAFT_SOURCE}; ${OWNER_CONFIRMED_SOURCE}; ${OWNER_DECISION_GROUPS_SOURCE}` : `${OWNER_DRAFT_SOURCE}; ${OWNER_CONFIRMED_SOURCE}`, approvalNotes: 'Owner-confirmed figures and terms (19 Nov 2026), not yet approved for publication. Plans 1, 3 and 10 back the three groups the owner opened for December 2026 (decision 21 Nov 2026; middle group changed from ₹4L to ₹3L on 26 Nov 2026, D-076); the other seven are examples. Agreement particulars are not approved. Owner states no late-payment penalty applies currently; publish nothing about penalties. Tamil text needs native review.' } }))
  const groups: Fixture[] = plans.map((plan, index) => ({ collection: 'groups', stableKey: `group:sample-${index + 1}`, relationKeys: { plan: { collection: 'plans', stableKey: plan.stableKey } }, data: { publicReference: `SAMPLE-GROUP-${index + 1}`, publicStatus: OPEN_GROUP_INDEXES.has(index) ? 'pending' : 'sample', displayAttributes: localized({ label: SEED_PREVIEW_LABEL }, { label: 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும்' }), ...(OPEN_GROUP_INDEXES.has(index) ? { enrollmentStatus: 'seats_available', startsOn: OPEN_GROUP_STARTS_ON } : { enrollmentStatus: null, startsOn: null }), ...governed(`group:sample-${index + 1}`), ...(OPEN_GROUP_INDEXES.has(index) ? { sourceReference: OWNER_DECISION_GROUPS_SOURCE } : {}) } }))
  const branch: Fixture = { collection: 'branches', stableKey: 'branch:thiruverkadu-preview', data: { name: localized('Thiruverkadu office', 'திருவேற்காடு அலுவலகம்'), locality: localized('Thiruverkadu, Chennai 600077', 'திருவேற்காடு, சென்னை 600077'), addressLines: localized([{ line: 'Shop No. 6, Commercial Building' }, { line: 'VGN Temple Town, Sivan Kovil Street' }, { line: 'Thiruverkadu, Chennai – 600077' }], [{ line: 'கடை எண்.6, வணிக வளாகம்' }, { line: 'VGN டெம்பிள் டவுன், சிவன் கோவில் தெரு' }, { line: 'திருவேற்காடு, சென்னை – 600077' }]), phone: '+91 97901 93052', email: 'devikarumariamman.chit@gmail.com', openingHours: localized('Monday to Saturday, 10:00 am to 7:00 pm; closed on Sunday', 'திங்கள் முதல் சனி வரை, காலை 10:00 முதல் மாலை 7:00 வரை; ஞாயிற்றுக்கிழமை விடுமுறை'), directionsUrl: DIRECTIONS_URL, directionsStatus: 'available', contactStatus: 'verified', ...governed('branch:thiruverkadu-preview'), sourceReference: OWNER_CONFIRMED_SOURCE, approvalNotes: 'Owner-confirmed office address (English; Tamil from the signboard), phone, email and opening hours. The MCA registered office (A105, VGN Temple Town) is a separate fact kept in the evidence ledger only. Directions use the owner-supplied TEMPORARY Google Maps link (19 Nov 2026); replace it with the real link after the Google Business listing is approved. Tamil link label needs native review. No WhatsApp link by owner instruction. Tamil hours text needs native review.' } }
  const faqDrafts = [
    ['When was the company incorporated?', 'நிறுவனம் எப்போது பதிவு செய்யப்பட்டது?', 'The MCA incorporation certificate records 8 December 2025. This confirms company formation, not a chit-fund sector licence.', 'MCA நிறுவனச் சான்றிதழ் 8 டிசம்பர் 2025 எனப் பதிவு செய்கிறது. இது நிறுவன உருவாக்கத்தை உறுதிப்படுத்துகிறது; சீட்டு நிதித் துறை உரிமம் அல்ல.', INCORPORATION_SOURCE],
    ['How long has your family been running chits?', 'உங்கள் குடும்பம் எவ்வளவு காலமாக சீட்டு நடத்தி வருகிறது?', 'Our family chit tradition goes back to 2000, when it began informally among friends and relatives. The company itself was incorporated on 8 December 2025.', 'எங்கள் குடும்ப சீட்டு மரபு 2000 வரை செல்கிறது; அது நண்பர்கள் மற்றும் உறவினர்களிடையே முறைசாராத் தொடங்கியது. நிறுவனம் 8 டிசம்பர் 2025 அன்று பதிவு செய்யப்பட்டது.', OWNER_ATTESTED_SOURCE],
    ['Are the displayed plan figures open for subscription?', 'காட்டப்படும் திட்ட எண்கள் சந்தாவிற்கு திறந்தவையா?', 'Only three groups starting in December 2026 are open: ₹1,00,000, ₹3,00,000 and ₹20,00,000. Seats are available — call to join. All other figures are examples, and no other group should be treated as open.', '2026 டிசம்பரில் தொடங்கும் மூன்று குழுக்கள் மட்டுமே திறந்தவை: ₹1,00,000, ₹3,00,000 மற்றும் ₹20,00,000. இடங்கள் உள்ளன — சேர அழைக்கவும். மற்ற அனைத்து எண்களும் உதாரணங்கள்; வேறு எந்தக் குழுவும் திறந்ததாகக் கருதப்படக்கூடாது.', OWNER_DECISION_GROUPS_SOURCE],
    ['Is the incorporation certificate the chit licence?', 'நிறுவனச் சான்றிதழே சீட்டு உரிமமா?', 'No. The certificate itself says it is neither a licence nor permission to conduct regulated business or solicit funds from the public.', 'இல்லை. ஒழுங்குமுறை வணிகம் நடத்த அல்லது பொதுமக்களிடமிருந்து நிதி கோருவதற்கான உரிமம் அல்லது அனுமதி அல்ல என்று சான்றிதழே குறிப்பிடுகிறது.', INCORPORATION_SOURCE],
    ['Where can I find auction information?', 'ஏலத் தகவலை எங்கே காணலாம்?', 'Auction notices are on the Auctions page, each with the time it was last updated. Auctions are held at the office and online, and the auction day varies by group. Please confirm details with the branch.', 'ஏல அறிவிப்புகள் ஏலங்கள் பக்கத்தில் உள்ளன; ஒவ்வொன்றிலும் கடைசியாகப் புதுப்பிக்கப்பட்ட நேரம் இருக்கும். ஏலம் அலுவலகத்திலும் ஆன்லைனிலும் நடைபெறும்; ஏல நாள் குழுவைப் பொறுத்து மாறுபடும். விவரங்களை கிளையுடன் உறுதிப்படுத்தவும்.', OWNER_CONFIRMED_SOURCE],
    ['How do I join a chit group?', 'சீட்டுக் குழுவில் எவ்வாறு சேருவது?', 'Call or visit the office. Joining needs Aadhaar and PAN. Joining, KYC and payments are handled at our office, not on this website.', 'அலுவலகத்தை அழைக்கவும் அல்லது நேரில் வரவும். சேர்வதற்கு ஆதார் மற்றும் பான் தேவை. சேர்தல், KYC மற்றும் பணம் செலுத்துதல் எங்கள் அலுவலகத்தில் நடைபெறும்; இந்த இணையதளத்தில் அல்ல.', OWNER_CONFIRMED_SOURCE],
  ] as const
  const faqs: Fixture[] = faqDrafts.map(([question, taQuestion, answer, taAnswer, sourceReference], index) => ({ collection: 'faqs', stableKey: `faq:sample-${index + 1}`, data: { question: localized(question, taQuestion), answer: localized(answer, taAnswer), category: localized('General', 'பொதுவானவை'), sortOrder: index + 1, ...governed(`faq:sample-${index + 1}`), sourceReference } }))
  const legalKinds = ['privacy', 'terms', 'grievance', 'accessibility', 'regulatory-disclosures'] as const
  const legal: Fixture[] = legalKinds.map((kind) => ({ collection: 'legal-documents', stableKey: `legal:${kind}`, data: { kind, title: localized(legalDrafts[kind].title.en, legalDrafts[kind].title.ta), body: localized(legalDrafts[kind].body.en, legalDrafts[kind].body.ta), documentStatus: 'pending', ...governed(`legal:${kind}`), sourceReference: kind === 'privacy' || kind === 'grievance' ? `${OWNER_GRIEVANCE_SOURCE}; ${LEGAL_DRAFT_SOURCE}` : LEGAL_DRAFT_SOURCE, approvalNotes: 'First draft (Phase 11); CA answers applied 2026-11-27 (D-080). Never published until legal review is recorded, native Tamil review is done and a publisher approves; any owner-confirmation marker left in the text must be resolved first. Do not invent numbers or regulatory facts to clear a marker.' } }))
  const media: Fixture = { collection: 'media', stableKey: 'media:preview-emblem-metadata', data: { stableKey: 'media:preview-emblem-metadata', alt: localized('Sample preview emblem metadata', 'மாதிரி முன்னோட்ட சின்ன விவரங்கள்'), caption: localized(SEED_PREVIEW_LABEL, 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும்'), isMock: true, approvedForPreview: true, previewLabel: SEED_PREVIEW_LABEL, publicationTarget: 'preview', sourceReference: FIXTURE_SOURCE, publisherApproval: 'pending', rightsStatus: 'pending' }, upload: { data: previewMediaBytes, mimetype: 'image/png', name: 'preview-media-fixture.png', size: previewMediaBytes.length } }
  const auctionSpec: readonly [string, number, 'scheduled' | 'in_progress' | 'completed' | 'postponed' | 'cancelled', number, string?][] = [
    ['current-scheduled', 30, 'scheduled', 0], ['in-progress', -15, 'in_progress', -5], ['completed', -120, 'completed', -110], ['upcoming-one', 1440, 'scheduled', 0], ['upcoming-two', 2880, 'scheduled', 0], ['postponed', -60, 'postponed', -10, 'Sample postponement notice; contact verification pending.'], ['cancelled', -90, 'cancelled', -15, 'Sample cancellation notice; no replacement date is implied.'], ['expired', -180, 'scheduled', -170],
  ]
  const auctions: Fixture[] = auctionSpec.map(([key, scheduledOffset, status, updatedOffset, correction], index) => ({ collection: 'auctions', stableKey: `auction:${key}`, relationKeys: { group: { collection: 'groups', stableKey: groups[index % groups.length].stableKey }, branch: { collection: 'branches', stableKey: branch.stableKey } }, data: { scheduledAt: at(scheduledOffset), auctionStatus: status, publicVenueLabel: localized('Preview venue — verification pending', 'முன்னோட்ட இடம் — சரிபார்ப்புக்காக காத்திருக்கிறது'), lastUpdatedAt: at(updatedOffset), correctionText: correction ? localized(correction, 'மாதிரி திருத்த அறிவிப்பு; கிளையுடன் உறுதிப்படுத்தவும்.') : undefined, originalScheduledAt: correction ? at(scheduledOffset - 30) : undefined, freshnessThresholdMinutes: 60, verifiedContactAvailable: false, publiclyVisibleUntil: at(status === 'cancelled' || status === 'postponed' ? 10_080 : 4_320), ...governed(`auction:${key}`) } }))
  const all = [...pages, ...plans, ...groups, branch, ...faqs, ...legal, media, ...auctions]
  return all.map((fixture) => TAMIL_APPROVED_STABLE_KEYS.has(fixture.stableKey) ? { ...fixture, data: { ...fixture.data, tamilReviewStatus: 'approved', approvalNotes: TAMIL_APPROVED_NOTES } } : fixture)
}

export function createGlobalFixtures() {
  return [{ slug: 'site-settings' as const, data: { businessDisplayName: localized('Sri Devi Karumari Amman Chit Funds — preview', 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ் — முன்னோட்டம்'), demoBanner: localized('Sample content preview. Legal and Tamil details and plan terms require approval before launch.', 'மாதிரி உள்ளடக்க முன்னோட்டம். சட்ட மற்றும் தமிழ் விவரங்கள் மற்றும் திட்ட விதிமுறைகள் வெளியீட்டிற்கு முன் ஒப்புதல் பெற வேண்டும்.'), defaultLocale: 'en', timezone: 'Asia/Kolkata', previewMode: true, verifiedContactStatus: 'verified', chitSanctionGranted: false, seoDefaults: localized({ titleSuffix: 'Preview', description: 'Sample preview content only.' }, { titleSuffix: 'முன்னோட்டம்', description: 'மாதிரி முன்னோட்ட உள்ளடக்கம் மட்டும்.' }), ...governedGlobal() } }, { slug: 'navigation' as const, data: { primaryItems: localized([{ label: 'Home', routeKey: 'home' }, { label: 'How chits work', routeKey: 'how-chits-work' }, { label: 'Plans', routeKey: 'plans' }, { label: 'Auctions', routeKey: 'auctions' }], [{ label: 'முகப்பு', routeKey: 'home' }, { label: 'சீட்டு செயல்முறை', routeKey: 'how-chits-work' }, { label: 'திட்டங்கள்', routeKey: 'plans' }, { label: 'ஏலங்கள்', routeKey: 'auctions' }]), helpItems: localized([{ label: 'FAQs', routeKey: 'faqs' }, { label: 'Contact', routeKey: 'contact' }], [{ label: 'கேள்விகள்', routeKey: 'faqs' }, { label: 'தொடர்பு', routeKey: 'contact' }]), footerItems: localized([{ label: 'Privacy', routeKey: 'legal-privacy' }, { label: 'Accessibility', routeKey: 'legal-accessibility' }], [{ label: 'தனியுரிமை', routeKey: 'legal-privacy' }, { label: 'அணுகல்தன்மை', routeKey: 'legal-accessibility' }]), ...governedGlobal() } }]
}
