import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Product Bids',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
