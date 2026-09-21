'use client'

import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
export default function Error() { return <PageFrame pageKey="home"><RouteState kind="error" locale="en" routeKey="home" /></PageFrame> }
