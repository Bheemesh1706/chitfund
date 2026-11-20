"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { recoveryRoute } from '@/components/site/route-recovery'

export default function NotFound() {
  const { locale } = recoveryRoute(usePathname())
  const text = locale === 'ta' ? { title: 'பக்கம் கிடைக்கவில்லை', home: 'முகப்பிற்குச் செல்லவும்' } : { title: 'Page not found', home: 'Go to home' }
  return <PageFrame pageKey="not-found" state="not-found" prerendered><h1>{text.title}</h1><RouteState kind="unavailable" locale={locale} routeKey="not-found" /><p className="support-actions"><Link href={`/${locale}`}>{text.home}</Link></p></PageFrame>
}
