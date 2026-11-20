import { NextResponse, type NextRequest } from 'next/server'
import { isPublicLocale } from '@/server/route-registry'

// An unsupported first path segment (e.g. /not-a-locale, /xx/about) would match
// the dynamic [locale] route. Rewrite it to a path no route matches (deeper than
// any page) so Next serves global-not-found with a 404, without
// generateStaticParams, which races on the dev prerender manifest.
const UNMATCHED = '/__unsupported-locale__/a/b/c/d/e'

export function proxy(request: NextRequest) {
  const [first] = request.nextUrl.pathname.split('/').filter(Boolean)
  if (first && !isPublicLocale(first)) return NextResponse.rewrite(new URL(UNMATCHED, request.url))
  return NextResponse.next()
}

// Skip the app's non-locale surfaces: admin, API, framework internals, and files.
export const config = { matcher: ['/((?!(?:admin|api|_next)(?:/|$)|.*\\..*).*)'] }
