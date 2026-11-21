"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PageFrame } from '@/components/site/page-frame'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { recoveryRoute } from '@/components/site/route-recovery'

// Both locales say the page does not exist (D-071, D-073). The Tamil is unreviewed (ledger, "Tamil needing native review (Phase 14)").
const copy = {
  en: { title: 'Page not found', alertTitle: 'This page does not exist', alertBody: 'Check the address or go to the home page.', home: 'Go to home' },
  ta: { title: 'பக்கம் கிடைக்கவில்லை', alertTitle: 'நீங்கள் தேடிய பக்கம் இல்லை', alertBody: 'முகவரியைச் சரிபார்க்கவும் அல்லது முகப்புப் பக்கத்திற்குச் செல்லவும்.', home: 'முகப்பிற்குச் செல்லவும்' },
} as const

export default function NotFound() {
  const { locale } = recoveryRoute(usePathname())
  const text = copy[locale]
  return <PageFrame pageKey="not-found" state="not-found" prerendered><h1>{text.title}</h1>
    <Alert data-qa="screen-not-found-state" className="route-state"><AlertTitle>{text.alertTitle}</AlertTitle><AlertDescription>{text.alertBody}</AlertDescription></Alert>
    <p className="support-actions"><Link href={`/${locale}`}>{text.home}</Link></p></PageFrame>
}
