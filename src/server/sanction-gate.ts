import type { AuctionReader } from './public-auctions'
import type { ContentReader } from './public-content'
import type { OpenGroupReader, PlanReader } from './public-plans'
import type { SupportReader } from './public-support'
import type { PublicLocale } from './route-registry'
import { isPubliclyVisibleDocument } from './public-visibility'
import type { AppEnvironment } from './env'

/**
 * Chit-sanction switch (D-081). The company's application for sanction under the Chit Funds Act, 1982 is pending, so
 * until the owner turns `site-settings.chitSanctionGranted` on, public pages must not invite anyone to join a group.
 * The gate sits on the public readers: when off it hides the open-group records and swaps the open-group copy for the
 * wording below. The database keeps its open-group data (enrollmentStatus, startsOn, copy); when on, readers are untouched.
 */
export type SanctionReaders = { content: ContentReader; plans: PlanReader & OpenGroupReader; auctions: AuctionReader; support: SupportReader }
type Doc = Record<string, unknown>
type Text = Record<PublicLocale, string>

/** Strict: only a visible settings document with the box ticked turns the invitations back on. */
export function isSanctionGranted(settings: Doc | null | undefined, appEnv: AppEnvironment): boolean {
  return !!settings && isPubliclyVisibleDocument(settings, appEnv) && settings.chitSanctionGranted === true
}

const PENDING_INTRO: Text = {
  en: 'The plans below are examples. Our application for sanction under the Chit Funds Act, 1982 is pending; we will announce groups here once it is granted.',
  ta: 'கீழே உள்ள திட்டங்கள் உதாரணங்கள். சீட்டு நிதிச் சட்டம், 1982-ன் கீழ் அனுமதிக்கான எங்கள் விண்ணப்பம் நிலுவையில் உள்ளது; அது வழங்கப்பட்டதும் குழுக்களை இங்கே அறிவிப்போம்.',
}
const PLANS_BLOCK_TAIL: Text = {
  en: 'Each plan has 20 members and runs for 20 months. Group size, auction method, foreman commission, joining documents and prize-winner security are listed under each plan. The chit agreement you sign sets the final terms of your group.',
  ta: 'ஒவ்வொரு திட்டத்திலும் 20 உறுப்பினர்கள்; காலம் 20 மாதங்கள். குழு அளவு, ஏல முறை, நடத்துநர் கமிஷன், சேர்வதற்கான ஆவணங்கள் மற்றும் சீட்டு பெறுபவரின் உத்தரவாதம் ஆகியவை ஒவ்வொரு திட்டத்தின் கீழும் கொடுக்கப்பட்டுள்ளன. நீங்கள் கையொப்பமிடும் சீட்டு ஒப்பந்தம் உங்கள் குழுவின் இறுதி விதிமுறைகளை நிர்ணயிக்கும்.',
}
const FAQ_COPY: Record<string, Text> = {
  'faq:sample-3': {
    en: 'No. The plan figures are examples. Our application for sanction under the Chit Funds Act, 1982 is pending; we will announce groups on the Plans page once it is granted.',
    ta: 'இல்லை. திட்ட எண்கள் உதாரணங்கள். சீட்டு நிதிச் சட்டம், 1982-ன் கீழ் அனுமதிக்கான எங்கள் விண்ணப்பம் நிலுவையில் உள்ளது; அது வழங்கப்பட்டதும் குழுக்களை திட்டங்கள் பக்கத்தில் அறிவிப்போம்.',
  },
  'faq:sample-6': {
    en: 'No group is open for joining yet. Our application for sanction under the Chit Funds Act, 1982 is pending. You may call or visit the office with questions. Joining, KYC and payments will be handled at our office, not on this website.',
    ta: 'எந்தக் குழுவும் இன்னும் சேர்வதற்குத் திறக்கப்படவில்லை. சீட்டு நிதிச் சட்டம், 1982-ன் கீழ் அனுமதிக்கான எங்கள் விண்ணப்பம் நிலுவையில் உள்ளது. கேள்விகளுக்கு அலுவலகத்தை அழைக்கலாம் அல்லது நேரில் வரலாம். சேர்தல், KYC மற்றும் பணம் செலுத்துதல் எங்கள் அலுவலகத்தில் நடைபெறும்; இந்த இணையதளத்தில் அல்ல.',
  },
}

/** The three plans that back the December 2026 groups (D-061, D-076). With the switch off they read like the seven example plans. */
const OPEN_PLANS: Record<string, { monthly: string; value: string; taValue: string }> = {
  'plan:sample-1': { monthly: '₹5,000', value: '₹1 lakh', taValue: '₹1 லட்சம்' },
  'plan:sample-3': { monthly: '₹15,000', value: '₹3 lakh', taValue: '₹3 லட்சம்' },
  'plan:sample-10': { monthly: '₹1,00,000', value: '₹20 lakh', taValue: '₹20 லட்சம்' },
}

export function gatePlan(plan: Doc, locale: PublicLocale): Doc {
  const open = typeof plan.stableKey === 'string' ? OPEN_PLANS[plan.stableKey] : undefined
  if (!open) return plan
  const ta = locale === 'ta'
  return {
    ...plan,
    name: ta ? `${open.taValue} சீட்டு — உதாரணம்` : `${open.value} chit — example`,
    summary: ta ? `20 உறுப்பினர்களுடன் 20 மாதங்களுக்கு மாதம் ${open.monthly}; சீட்டு மதிப்பு ${open.taValue}. உதாரணம் மட்டும்; இந்தத் திட்டத்தில் திறந்த குழு எதுவும் இல்லை.` : `${open.monthly} per month for 20 months with 20 members; chit value ${open.value}. Example only; no group is open for this plan.`,
    enquiryContext: ta ? `${open.taValue} உதாரணத் திட்டம்; விவரங்களை கிளையுடன் உறுதிப்படுத்தவும்` : `${open.value} example plan; confirm details with the branch`,
  }
}

export function gatePage(page: Doc, locale: PublicLocale): Doc {
  if (page.slug !== 'plans') return page
  const first = Array.isArray(page.blocks) && page.blocks[0] && typeof page.blocks[0] === 'object' ? page.blocks[0] as Doc : {}
  const seo = page.seo && typeof page.seo === 'object' ? { ...(page.seo as Doc), description: PENDING_INTRO[locale] } : page.seo
  return { ...page, description: PENDING_INTRO[locale], seo, blocks: [{ ...first, type: 'notice', text: `${PENDING_INTRO[locale]} ${PLANS_BLOCK_TAIL[locale]}` }] }
}

export function gateFaq(faq: Doc, locale: PublicLocale): Doc {
  const copy = typeof faq.stableKey === 'string' ? FAQ_COPY[faq.stableKey] : undefined
  return copy ? { ...faq, answer: copy[locale] } : faq
}

/** Wraps the public readers. Granted: returned as is. Not granted: no open groups, example wording for the three open plans, the plans intro and two FAQs. */
export function applySanctionGate<T extends SanctionReaders>(readers: T, granted: boolean, locale: PublicLocale): T {
  if (granted) return readers
  return {
    ...readers,
    content: { ...readers.content, async findPage(args) { const page = await readers.content.findPage(args); return page ? gatePage(page, locale) : page } },
    plans: { async findPlans(args) { return (await readers.plans.findPlans(args)).map((plan) => gatePlan(plan, locale)) }, async findOpenGroups() { return [] } },
    support: { ...readers.support, async findFaqs(args) { return (await readers.support.findFaqs(args)).map((faq) => gateFaq(faq, locale)) } },
  }
}
