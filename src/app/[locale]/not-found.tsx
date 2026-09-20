import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
export default function NotFound() { return <PageFrame pageKey="not-found"><RouteState kind="unavailable" locale="en" routeKey="home" /></PageFrame> }
