import { EnquiryForm } from '@/features/enquiry/enquiry-form'
import { PageFrame } from '@/components/site/page-frame'
import { ContactDetails, DirectionsLink } from '@/components/public/support-pages'
import { getPublicReaders } from '@/server/public-readers'
import { getPublicBranches } from '@/server/public-support'
import { getPlanEnquiryContext, getPublishedPlans } from '@/server/public-plans'
import { env } from '@/server/env'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; return isPublicLocale(locale) ? publicPageMetadata(locale, 'contact') : {} }

export default async function ContactPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ plan?: string | string[] }> }) {
  const [{ locale }, query] = await Promise.all([params, searchParams])
  if (!isPublicLocale(locale)) notFound()
  const rawPlan = typeof query.plan === 'string' ? query.plan : undefined
  const readers = await getPublicReaders(locale)
  const [plans, branches] = await Promise.all([getPublishedPlans(readers.plans, locale), getPublicBranches(readers.support, locale)])
  const context = getPlanEnquiryContext(plans, rawPlan)
  const live = env.appEnv === 'production'
  const text = locale === 'ta' ? { title: 'கிளையை தொடர்புகொள்ளவும்', lead: 'விரைவான பதிலுக்கு அலுவலகத்தை அழைக்கவும். '+ (live ? 'படிவத்தில் அனுப்பும் விசாரணை பாதுகாப்பாகச் சேமிக்கப்படும்; இது மின்னஞ்சல் அல்லது WhatsApp மூலம் செய்தி அனுப்பாது.' : 'இந்த முன்னோட்டப் படிவம் இணையதள ஓட்டத்தைச் சோதிக்க மட்டுமே; இது மின்னஞ்சல் அல்லது WhatsApp மூலம் செய்தி அனுப்பாது.') } : { title: 'Contact the branch', lead: 'For a quick answer, call the office. ' + (live ? 'An enquiry sent through this form is stored securely for the branch team; it does not send an email or WhatsApp message.' : 'This preview form only tests the website flow; it does not send an email or WhatsApp message.') }
  return <PageFrame pageKey="contact"><h1>{text.title}</h1><p className="page-lead">{text.lead}</p>{branches[0] ? <><ContactDetails locale={locale} branch={branches[0]} /><DirectionsLink locale={locale} branch={branches[0]} /></> : null}<EnquiryForm locale={locale} live={live} plan={context ? { id: context.id, name: context.name, stableKey: context.stableKey } : undefined} /></PageFrame>
}
