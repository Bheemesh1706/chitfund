"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { recoveryRoute } from '@/components/site/route-recovery'

// New Tamil (2026-11-21, ledger "Tamil needing native review"): the alert states that the page does not exist.
const tamil = { title: 'பக்கம் கிடைக்கவில்லை', alertTitle: 'நீங்கள் தேடிய பக்கம் இல்லை', alertBody: 'முகவரியைச் சரிபார்க்கவும் அல்லது முகப்புப் பக்கத்திற்குச் செல்லவும்.', home: 'முகப்பிற்குச் செல்லவும்' }

export default function NotFound() {
  const { locale } = recoveryRoute(usePathname())
  const text = locale === 'ta' ? tamil : { title: 'Page not found', home: 'Go to home' }
  return <PageFrame pageKey="not-found" state="not-found" prerendered><h1>{text.title}</h1>{locale === 'ta'
    ? <Alert data-qa="screen-not-found-state" className="route-state"><AlertTitle>{tamil.alertTitle}</AlertTitle><AlertDescription>{tamil.alertBody}</AlertDescription></Alert>
    : <RouteState kind="unavailable" locale={locale} routeKey="not-found" />}<p className="support-actions"><Link href={`/${locale}`}>{text.home}</Link></p></PageFrame>
}
