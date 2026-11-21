import type { MetadataRoute } from 'next'
import { routePaths } from '@/components/site/site-routes'
import { getPublishedPage } from './public-content'
import { getLegalDocument, getPublicBranches, getPublishedFaqs, type PublicLegalDocument } from './public-support'
import { isPubliclyVisibleDocument } from './public-visibility'
import { LEGAL_KINDS, LOCALES, type PageRouteKey, type PublicLocale } from './route-registry'
import type { AppEnvironment } from './env'
import type { PublicReaders } from './public-readers'

type Document = Record<string, unknown>
type Candidate = { routeKey: PageRouteKey; docs: (Document | null | undefined)[] }

const PAGE_BACKED = ['home', 'about', 'how-chits-work', 'plans', 'why-us'] as const

/** Latest `updatedAt` among the documents, or undefined when none carries a valid one. */
export function latestUpdate(docs: (Document | null | undefined)[]): Date | undefined {
  const times = docs.flatMap((doc) => { const time = typeof doc?.updatedAt === 'string' ? Date.parse(doc.updatedAt) : Number.NaN; return Number.isNaN(time) ? [] : [time] })
  return times.length ? new Date(Math.max(...times)) : undefined
}

/**
 * Mirrors `LegalPage`: a legal page renders only a visible, non-pending document with a body. For Tamil,
 * `getLegalDocument` already returns pending unless the title and body exist and Tamil review is approved (D-008, D-011).
 */
export function legalPageRenders(document: PublicLegalDocument | { status: 'pending'; kind: string } | null): boolean {
  return !!document && document.status !== 'pending' && 'body' in document && !!document.body
}

/** Wraps a reader method so the raw documents it returns can be inspected after the shared public serializer has judged them. */
function capture<Args extends unknown[], Result>(method: (...args: Args) => Promise<Result>, sink: Document[]) {
  return async (...args: Args): Promise<Result> => {
    const result = await method(...args)
    for (const item of Array.isArray(result) ? result : [result]) if (item && typeof item === 'object') sink.push(item as Document)
    return result
  }
}

async function localeCandidates(locale: PublicLocale, readers: PublicReaders, appEnv: AppEnvironment): Promise<Candidate[]> {
  const found: Candidate[] = []

  for (const slug of PAGE_BACKED) {
    const seen: Document[] = []
    const page = await getPublishedPage({ ...readers.content, findPage: capture(readers.content.findPage, seen) }, locale, slug, appEnv)
    if (page?.availability === 'available') found.push({ routeKey: slug, docs: seen })
  }

  const branchDocs: Document[] = []
  const branches = await getPublicBranches({ ...readers.support, findBranches: capture(readers.support.findBranches, branchDocs) }, locale, appEnv)
  if (branches.length) found.push({ routeKey: 'branch', docs: branchDocs })
  // The contact page always renders (its form needs no CMS content); the branch record only dates it.
  found.push({ routeKey: 'contact', docs: branchDocs })

  const faqDocs: Document[] = []
  const faqs = await getPublishedFaqs({ ...readers.support, findFaqs: capture(readers.support.findFaqs, faqDocs) }, locale, undefined, appEnv)
  if (faqs.length) found.push({ routeKey: 'faqs', docs: faqDocs })

  const auctions = (await readers.auctions.findAuctions({ locale })).filter((auction) => isPubliclyVisibleDocument(auction, appEnv))
  if (auctions.length) for (const routeKey of ['auctions', 'auctions-current', 'auctions-upcoming'] as const) found.push({ routeKey, docs: auctions })

  for (const kind of LEGAL_KINDS) {
    const seen: Document[] = []
    const document = await getLegalDocument({ ...readers.support, findLegal: capture(readers.support.findLegal, seen) }, locale, kind, appEnv)
    if (legalPageRenders(document)) found.push({ routeKey: `legal-${kind}` as PageRouteKey, docs: seen })
  }
  return found
}

/**
 * Sitemap rows for the pages that actually render content. A route whose backing record is missing,
 * unapproved, or in the "not available yet" state is left out (a Tamil legal page appears once its Tamil is approved). The date
 * is the latest CMS update of the records behind the page, else `fallbackDate`.
 */
export async function buildSitemapEntries(options: { siteUrl: string; appEnv: AppEnvironment; fallbackDate: Date; getReaders: (locale: PublicLocale) => Promise<PublicReaders> }): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = []
  for (const locale of LOCALES) {
    const candidates = await localeCandidates(locale, await options.getReaders(locale), options.appEnv)
    for (const { routeKey, docs } of candidates) entries.push({ url: `${options.siteUrl}/${locale}${routePaths[routeKey]}`, lastModified: latestUpdate(docs) ?? options.fallbackDate })
  }
  return entries
}
