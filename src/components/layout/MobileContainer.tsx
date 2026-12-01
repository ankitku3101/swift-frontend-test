import type { ReactNode } from 'react'

interface MobileContainerProps {
  children: ReactNode
}

/**
 * Phone-width page frame: fluid up to 480px, then centred on the dark page
 * background (same as the reference at any viewport width). It is the
 * positioning context for the payment sheet and dialogs.
 */
export default function MobileContainer({ children }: MobileContainerProps) {
  return (
    <div className="min-h-dvh bg-page">
      <main className="@container relative mx-auto min-h-dvh w-full max-w-120">{children}</main>
    </div>
  )
}
