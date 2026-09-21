import * as Dialog from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export const Sheet = Dialog.Root
export const SheetTrigger = Dialog.Trigger
export const SheetClose = Dialog.Close

export function SheetContent({ className, children, ...props }: ComponentProps<typeof Dialog.Content>) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="ui-sheet__overlay" />
      <Dialog.Content className={cn('ui-sheet__content', className)} {...props}>
        {children}
        <Dialog.Close className="ui-sheet__close" aria-label="Close navigation"><X aria-hidden="true" /></Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  )
}
