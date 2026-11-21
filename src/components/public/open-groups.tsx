import { formatGroupStart, type PublicOpenGroup } from '@/server/public-plans'
import { phoneHref } from '@/components/public/support-pages'
import type { PublicLocale } from '@/server/route-registry'

/** Tamil strings are unreviewed and listed for native review in docs/content/content-evidence-ledger.md (D-061). */
const copy = {
  en: { heading: 'Open groups', seats_available: 'Seats available — call to join', full: 'Group full', starts: 'Starts', monthly: 'Monthly contribution', call: 'Call' },
  ta: { heading: 'திறந்த குழுக்கள்', seats_available: 'இடங்கள் உள்ளன — சேர அழைக்கவும்', full: 'குழு நிரம்பியது', starts: 'தொடக்கம்', monthly: 'மாதாந்திர பங்களிப்பு', call: 'அழைக்க' },
} as const

/** Public open-group notices: status label only, never seat counts. The call link appears only for a verified branch phone. */
export function OpenGroups({ locale, groups, phone }: { locale: PublicLocale; groups: readonly PublicOpenGroup[]; phone?: string }) {
  if (!groups.length) return null
  const text = copy[locale]
  return <section className="content-section" aria-labelledby="open-groups" data-qa="open-groups"><h2 id="open-groups">{text.heading}</h2><div className="card-grid plan-grid">{groups.map((group) => {
    const month = group.startsOn ? formatGroupStart(group.startsOn, locale) : undefined
    return <article className="info-card" key={group.stableKey} data-qa="open-group-card" data-plan={group.planStableKey}><h3>{group.planName}{month ? ` · ${month}` : ''}</h3>
      {group.monthlyContribution ? <p>{text.monthly}: {group.monthlyContribution}</p> : null}
      {month ? <p>{text.starts}: {month}</p> : null}
      <span className="status-pill" data-qa="open-group-status" data-status={group.status}>{text[group.status]}</span>
      {group.status === 'seats_available' && phone ? <p><a href={phoneHref(phone)} data-qa="open-group-call">{text.call} {phone}</a></p> : null}</article>
  })}</div></section>
}
