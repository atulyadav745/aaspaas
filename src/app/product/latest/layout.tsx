import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Latest Products',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
