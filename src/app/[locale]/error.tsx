'use client'

import { RouteRecoveryState } from '@/components/site/route-recovery-state'
export default function Error({ retry }: { error: Error & { digest?: string }; retry: () => void }) { return <RouteRecoveryState kind="error" reset={retry} /> }
