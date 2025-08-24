import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Add New Product',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
