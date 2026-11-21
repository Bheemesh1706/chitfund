import { routePaths } from '@/components/site/site-routes'
import { LOCALES } from './route-registry'

export type RevalidationTarget = { paths: string[]; tags: string[] }
export type RevalidationPort = { revalidatePath(path: string): Promise<void> | void; revalidateTag(tag: string): Promise<void> | void }
export type PublishedPublicDocument = { id: string | number; updatedAt?: string; slug?: string; kind?: string }

const localePaths = (path: string) => LOCALES.map((locale) => `/${locale}${path}`)
const localized = (path: string, tag: string): RevalidationTarget => ({ paths: localePaths(path), tags: [tag, ...LOCALES.map((locale) => `${tag}:${locale}`)] })

/** Maps only public render dependencies. Staff-only fields and records never become cache targets. */
export function affectedPublicTargets(collection: string, document: PublishedPublicDocument): RevalidationTarget {
  if (collection === 'pages') {
    const suffix = document.slug === 'home' ? '' : document.slug === 'legal-privacy' ? '/legal/privacy' : document.slug === 'legal-terms' ? '/legal/terms' : document.slug === 'legal-grievance' ? '/legal/grievance' : document.slug === 'legal-accessibility' ? '/legal/accessibility' : document.slug === 'legal-regulatory-disclosures' ? '/legal/regulatory-disclosures' : `/${document.slug ?? ''}`
    return localized(suffix, `page:${document.slug ?? document.id}`)
  }
  if (collection === 'plans') return { paths: localePaths('/plans'), tags: ['plans', ...LOCALES.map((locale) => `plans:${locale}`)] }
  if (collection === 'groups') return { paths: [...localePaths('/plans'), ...localePaths('/auctions'), ...localePaths('/auctions/current'), ...localePaths('/auctions/upcoming')], tags: ['groups', 'plans', 'auctions'] }
  if (collection === 'auctions') return { paths: [...localePaths('/auctions'), ...localePaths('/auctions/current'), ...localePaths('/auctions/upcoming')], tags: ['auctions', ...LOCALES.map((locale) => `auctions:${locale}`)] }
  if (collection === 'branches') return { paths: [...localePaths('/branch'), ...localePaths('/auctions')], tags: ['branches', 'auctions'] }
  if (collection === 'faqs') return localized('/faqs', 'faqs')
  if (collection === 'legal-documents') return localized(`/legal/${document.kind ?? ''}`, `legal:${document.kind ?? document.id}`)
  // The shell (header, footer, navigation, demo banner) is on every page, and cached pages (D-075) would otherwise keep the old one.
  if (collection === 'site-settings' || collection === 'navigation') return { paths: Object.values(routePaths).flatMap(localePaths), tags: ['site-shell', ...LOCALES.map((locale) => `site-shell:${locale}`)] }
  return { paths: [], tags: [] }
}

const completedKeys = new Set<string>()

export async function revalidatePublic(collection: string, document: PublishedPublicDocument, port: RevalidationPort): Promise<RevalidationTarget> {
  const key = `${collection}:${document.id}:${document.updatedAt ?? 'unversioned'}`
  if (completedKeys.has(key)) return affectedPublicTargets(collection, document)
  const targets = affectedPublicTargets(collection, document)
  // Do not mark complete until every invalidation succeeds: an admin retry stays safe.
  for (const tag of targets.tags) await port.revalidateTag(tag)
  for (const path of targets.paths) await port.revalidatePath(path)
  completedKeys.add(key)
  return targets
}

export function resetRevalidationMemoryForTest() { completedKeys.clear() }

export const nextRevalidationPort: RevalidationPort = {
  async revalidatePath(path) { const cache = await import('next/cache'); (cache.revalidatePath as (value: string) => void)(path) },
  async revalidateTag(tag) { const cache = await import('next/cache'); (cache.revalidateTag as unknown as (value: string, profile: 'max') => void)(tag, 'max') },
}
