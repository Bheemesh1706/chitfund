import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { SampleLabel } from './content-sections'
import type { PublicPage } from '@/server/public-content'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'

const copy = {
  en: { process: 'Process', obligations: 'Things to confirm', example: 'Illustrative example', glossary: 'Terminology and glossary', glossaryPending: 'Approved glossary entries are not available yet. Please confirm terminology with the branch and the written agreement.', processBody: 'A chit is a group-based arrangement. The written agreement and branch-confirmed information determine the terms for any actual group.', obligationsBody: 'Before acting, read the agreement, ask how notices are confirmed, and understand the timing and responsibilities that apply to the specific group.', exampleBody: 'This is an educational example only. It does not show an available group, payment amount, return, eligibility result, or recommendation.' },
  ta: { process: 'செயல்முறை', obligations: 'உறுதிப்படுத்த வேண்டியவை', example: 'விளக்க உதாரணம்', glossary: 'சொற்களஞ்சியம்', glossaryPending: 'அங்கீகரிக்கப்பட்ட சொற்களஞ்சிய உள்ளடக்கம் இன்னும் கிடைக்கவில்லை. கிளையிலும் எழுத்துப்பூர்வ ஒப்பந்தத்திலும் உறுதிப்படுத்தவும்.', processBody: 'சிட் என்பது குழு அடிப்படையிலான ஏற்பாடாகும். உண்மையான எந்தக் குழுவிற்கும் எழுத்துப்பூர்வ ஒப்பந்தமும் கிளையில் உறுதிப்படுத்தப்பட்ட தகவல்களுமே விதிமுறைகளைத் தீர்மானிக்கின்றன.', obligationsBody: 'எதையும் மேற்கொள்வதற்கு முன், ஒப்பந்தத்தைப் படிக்கவும்; அறிவிப்புகள் எவ்வாறு உறுதிப்படுத்தப்படுகின்றன என்று கேட்கவும்; குறிப்பிட்ட குழுவுக்கு பொருந்தும் காலக்கெடு மற்றும் பொறுப்புகளைப் புரிந்துகொள்ளவும்.', exampleBody: 'இது கல்வி நோக்கத்திற்கான உதாரணம் மட்டுமே. இது திறந்திருக்கும் குழு, கட்டணத் தொகை, வருமானம், தகுதி முடிவு அல்லது பரிந்துரையைக் காட்டுவதில்லை.' },
} as const

export function EducationPage({ locale, routeKey, page }: { locale: PublicLocale; routeKey: Extract<PageRouteKey, 'how-chits-work' | 'about' | 'why-us'>; page: PublicPage | null }) {
  if (!page) return <PageFrame pageKey={routeKey} state="empty"><RouteState kind="empty" locale={locale} routeKey={routeKey} /></PageFrame>
  const text = copy[locale]
  return <PageFrame pageKey={routeKey}><SampleLabel locale={locale} /><h1>{page.title}</h1><p className="page-lead">{page.description}</p><div className="education-stack"><section className="info-card"><h2>{text.process}</h2><p>{text.processBody}</p></section><section className="info-card"><h2>{text.obligations}</h2><p>{text.obligationsBody}</p></section><section className="info-card" data-qa="illustrative-example"><h2>{text.example}</h2><p>{text.exampleBody}</p></section>{routeKey === 'how-chits-work' ? <section className="info-card" data-qa="glossary-pending"><h2>{text.glossary}</h2><p>{text.glossaryPending}</p></section> : null}</div></PageFrame>
}
