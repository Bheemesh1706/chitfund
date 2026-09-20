'use client'

import Link from 'next/link'
import { Menu } from 'lucide-react'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { routeHref } from './site-routes'

type Item = { label: string; routeKey: PageRouteKey }
export function MobileNavigation({ items, activeRoute, locale }: { items: Item[]; activeRoute: PageRouteKey; locale: PublicLocale }) {
  return <Sheet><SheetTrigger asChild><Button variant="outline" className="mobile-menu-trigger" data-qa="shell-mobile-menu-trigger" aria-label={locale === 'ta' ? 'வழிசெலுத்தலைத் திறக்கவும்' : 'Open navigation'}><Menu aria-hidden="true" /></Button></SheetTrigger><SheetContent aria-label={locale === 'ta' ? 'முதன்மை வழிசெலுத்தல்' : 'Primary navigation'}><nav className="mobile-navigation" data-qa="shell-mobile-menu">{items.map((item) => <SheetClose asChild key={item.routeKey}><Link href={routeHref(locale, item.routeKey)} aria-current={item.routeKey === activeRoute ? 'page' : undefined}>{item.label}</Link></SheetClose>)}</nav></SheetContent></Sheet>
}
