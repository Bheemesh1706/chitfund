import type { ComponentProps, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export function Alert({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('ui-alert', className)} role="status" {...props} />
}

/** An h2 by default; `level={1}` is for a state that is the only content of a page and so must carry the page's h1. */
export function AlertTitle({ className, level = 2, ...props }: HTMLAttributes<HTMLHeadingElement> & { level?: 1 | 2 }) {
  const Heading = level === 1 ? 'h1' : 'h2'
  return <Heading className={cn('ui-alert__title', className)} {...props} />
}

export function AlertDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('ui-alert__description', className)} {...props} />
}
