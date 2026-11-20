'use client'

import '@/app/globals.css'
import { usePathname } from 'next/navigation'
import NotFound from '@/app/[locale]/not-found'
import { recoveryRoute } from '@/components/site/route-recovery'

// Next renders this for any URL no route matches (the app has several root
// layouts, so a layout-composed 404 is impossible). Keeps the locale in `lang`.
export default function GlobalNotFound() {
  const { locale } = recoveryRoute(usePathname())
  return <html lang={locale}><body><NotFound /></body></html>
}
