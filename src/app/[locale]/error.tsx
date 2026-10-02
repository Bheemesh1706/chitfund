'use client'

import { RouteRecoveryState } from '@/components/site/route-recovery-state'
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <RouteRecoveryState kind="error" reset={reset} /> }
