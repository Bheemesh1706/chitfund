import Link from 'next/link'
import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { Button } from '@/components/ui/button'
import { FaqSearch } from '@/features/support/faq-search'
import type { PublicBranch, PublicFaq, PublicLegalDocument } from '@/server/public-support'
import type { PublicLocale } from '@/server/route-registry'
import { routeHref } from '@/components/site/site-routes'
import { SampleLabel } from '@/components/public/content-sections'
import { parseLegalBody } from '@/lib/legal-body'

export const phoneHref = (phone: string) => `tel:+91${phone.replace(/\D/g, '').slice(-10)}`
const contactText = {
  en: { phone: 'Phone', email: 'Email', hours: 'Office hours', address: 'Office address', walkIn: 'Walk-ins are welcome during office hours.' },
  ta: { phone: 'தொலைபேசி', email: 'மின்னஞ்சல்', hours: 'அலுவலக நேரம்', address: 'அலுவலக முகவரி', walkIn: 'அலுவலக நேரத்தில் நேரில் வரலாம்.' },
} as const

/** Owner-confirmed contact facts; rendered only when the branch record carries a verified contact status. */
export function ContactDetails({ locale, branch }: { locale: PublicLocale; branch: PublicBranch }) {
  const text = contactText[locale]
  if (!branch.verifiedContactAvailable || !(branch.phone || branch.email || branch.openingHours)) return null
  return <dl className="plan-disclosures" data-qa="contact-details">
    {branch.phone ? <div><dt>{text.phone}</dt><dd><a href={phoneHref(branch.phone)}>{branch.phone}</a></dd></div> : null}
    {branch.email ? <div><dt>{text.email}</dt><dd><a href={`mailto:${branch.email}`}>{branch.email}</a></dd></div> : null}
    {branch.openingHours ? <div><dt>{text.hours}</dt><dd>{branch.openingHours}. {text.walkIn}</dd></div> : null}
    {branch.addressLines?.length ? <div><dt>{text.address}</dt><dd>{branch.addressLines.join(', ')}</dd></div> : null}
  </dl>
}

const directionsText = { en: 'Get directions (opens in a new tab)', ta: 'வழிகாட்டுதல் பெறுக (புதிய தாவலில் திறக்கும்)' } as const

/** Owner-supplied map link; rendered only when the serializer approved the URL and status. */
export function DirectionsLink({ locale, branch }: { locale: PublicLocale; branch: PublicBranch }) {
  if (!branch.directionsUrl) return null
  return <div className="support-actions"><Button asChild variant="outline"><a href={branch.directionsUrl} target="_blank" rel="noopener noreferrer" data-qa="branch-directions-link">{directionsText[locale]}</a></Button></div>
}

export function FaqPage({ locale, faqs }: { locale: PublicLocale; faqs: PublicFaq[] }) {
  if (locale === 'ta') return <PageFrame pageKey="faqs" state="approval-pending"><RouteState kind="approval-pending" locale={locale} routeKey="faqs" titleLevel={1} /></PageFrame>
  return <PageFrame pageKey="faqs"><SampleLabel locale={locale} /><h1>Frequently asked questions</h1><p className="page-lead">Answers to common questions. Please confirm any financial or regulatory detail with the branch.</p><FaqSearch faqs={faqs} /></PageFrame>
}

export function BranchPage({ locale, branches }: { locale: PublicLocale; branches: PublicBranch[] }) {
  if (locale === 'ta') return <PageFrame pageKey="branch" state="approval-pending"><RouteState kind="approval-pending" locale={locale} routeKey="branch" titleLevel={1} /></PageFrame>
  return <PageFrame pageKey="branch"><SampleLabel locale={locale} /><h1>Branch information</h1>{branches.length ? branches.map((branch) => <section className="info-card" key={`${branch.name}-${branch.locality}`}><h2>{branch.name}</h2><p>{branch.locality}</p>{branch.addressLines?.map((line) => <p key={line}>{line}</p>)}{branch.verifiedContactAvailable ? <ContactDetails locale={locale} branch={branch} /> : <><div className="support-actions"><Button type="button" variant="outline" disabled aria-describedby="branch-contact-status">Contact details not available yet</Button></div><p id="branch-contact-status" className="support-reason">Please use the enquiry form on the Contact page.</p></>}{branch.directionsUrl ? <DirectionsLink locale={locale} branch={branch} /> : <><div className="support-actions"><Button type="button" variant="outline" disabled aria-describedby="branch-directions-status">Directions not available yet</Button></div><p id="branch-directions-status" className="support-reason">No map or directions link is available yet.</p></>}</section>) : <RouteState kind="empty" locale={locale} routeKey="branch" />}<Link className="reset-link" href={routeHref(locale, 'faqs')}>View FAQs</Link></PageFrame>
}

export function LegalPage({ locale, kind, document }: { locale: PublicLocale; kind: string; document: PublicLegalDocument | { status: 'pending'; kind: string } | null }) {
  const routeKey = `legal-${kind}` as 'legal-privacy' | 'legal-terms' | 'legal-grievance' | 'legal-accessibility' | 'legal-regulatory-disclosures'
  if (!document || document.status === 'pending') return <PageFrame pageKey={routeKey} state="approval-pending"><RouteState kind="approval-pending" locale={locale} routeKey={routeKey} titleLevel={1} />{locale === 'en' ? <p className="support-reason">This document is not available yet. Please contact the branch if you need it.</p> : null}</PageFrame>
  return <PageFrame pageKey={routeKey}><SampleLabel locale={locale} /><h1>{document.title}</h1>{document.body ? <LegalBody body={document.body} /> : <RouteState kind="approval-pending" locale={locale} routeKey={routeKey} />}<Link className="reset-link" href={routeHref(locale, 'contact')}>{locale === 'ta' ? 'கிளையை தொடர்புகொள்ளவும்' : 'Contact the branch'}</Link></PageFrame>
}

export function LegalBody({ body }: { body: string }) {
  return <div className="legal-body" data-qa="legal-body">{parseLegalBody(body).map((node, index) => node.kind === 'h2' ? <h2 key={index}>{node.text}</h2> : node.kind === 'ul' ? <ul key={index}>{node.items.map((item) => <li key={item}>{item}</li>)}</ul> : <p key={index}>{node.text}</p>)}</div>
}
