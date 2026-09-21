import { EnquiryForm } from '@/features/enquiry/enquiry-form'
import { PageFrame } from '@/components/site/page-frame'
import { getPublicReaders } from '@/server/public-readers'
import { getPlanEnquiryContext, getPublishedPlans } from '@/server/public-plans'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; return isPublicLocale(locale) ? publicPageMetadata(locale, 'contact') : {} }

export default async function ContactPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ plan?: string | string[] }> }) {
  const [{ locale }, query] = await Promise.all([params, searchParams])
  if (!isPublicLocale(locale)) notFound()
  const rawPlan = typeof query.plan === 'string' ? query.plan : undefined
  const plans = await getPublishedPlans((await getPublicReaders(locale)).plans, locale)
  const context = getPlanEnquiryContext(plans, rawPlan)
  const text = locale === 'ta' ? { title: 'கிளையை தொடர்புகொள்ளவும்', lead: 'இந்த முன்னோட்டப் படிவம் இணையதள ஓட்டத்தைச் சோதிக்க மட்டுமே. இது கிளைக்கு செய்தி அனுப்பாது.' } : { title: 'Contact the branch', lead: 'Use this preview form to test the website flow. It does not send a message to the branch.' }
  return <PageFrame pageKey="contact"><h1>{text.title}</h1><p className="page-lead">{text.lead}</p><EnquiryForm locale={locale} plan={context ? { id: context.id, name: context.name, stableKey: context.stableKey } : undefined} /></PageFrame>
}
