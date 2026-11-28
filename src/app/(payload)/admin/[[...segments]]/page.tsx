import type { Metadata } from 'next'
import config from '@payload-config'
import { RootPage, generatePageMetadata } from '@payloadcms/next/views'
import { importMap } from '../importMap'

type PageArgs = {
  params: Promise<{ segments?: string[] }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

// Payload builds the current route as `${adminRoute}/${segments.join('/')}` whenever `segments` is an array, so an empty array
// yields `/admin/` and never matches the dashboard route `/admin` (404 for signed-in users). Pass `undefined` through for the root.
function normalizeParams(params: PageArgs['params']) {
  return params.then(({ segments }) => ({ segments: segments as string[] }))
}

function normalizeSearchParams(searchParams: PageArgs['searchParams']) {
  return searchParams.then((params) => Object.fromEntries(
    Object.entries(params).filter((entry): entry is [string, string | string[]] => entry[1] !== undefined),
  ))
}

export const generateMetadata = ({ params }: PageArgs): Promise<Metadata> =>
  generatePageMetadata({
    config,
    params: normalizeParams(params),
    searchParams: Promise.resolve({}),
  })

export default function PayloadAdminPage({ params, searchParams }: PageArgs) {
  return RootPage({
    config,
    importMap,
    params: normalizeParams(params),
    searchParams: normalizeSearchParams(searchParams),
  })
}
