import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'

export default function Loading() { return <PageFrame pageKey="home"><RouteState kind="loading" locale="en" routeKey="home" /></PageFrame> }
