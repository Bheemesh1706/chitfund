import { EnquiryForm } from '@/features/enquiry/enquiry-form'
import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { createPreviewPublicReaders } from '@/server/preview-public-readers'
import { getPlanEnquiryContext, getPublishedPlans } from '@/server/public-plans'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; return isPublicLocale(locale) ? publicPageMetadata(locale, 'contact') : {} }

export default async function ContactPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ plan?: string | string[] }> }) {
  const [{ locale }, query] = await Promise.all([params, searchParams])
  if (!isPublicLocale(locale)) notFound()
  if (locale === 'ta') return <PageFrame pageKey="contact" state="approval-pending"><RouteState kind="approval-pending" locale={locale} routeKey="contact" /></PageFrame>
  const rawPlan = typeof query.plan === 'string' ? query.plan : undefined
  const plans = await getPublishedPlans(createPreviewPublicReaders(locale).plans, locale)
  const context = getPlanEnquiryContext(plans, rawPlan)
  return <PageFrame pageKey="contact"><h1>Contact the branch</h1><p className="page-lead">Use this preview form to test the website flow. It does not send a message to the branch.</p><EnquiryForm plan={context ? { id: context.id, name: context.name, stableKey: context.stableKey } : undefined} /></PageFrame>
}
