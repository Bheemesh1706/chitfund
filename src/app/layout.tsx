import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sri Karumari Amman Chit Funds',
  description: 'Public information website preview.',
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
