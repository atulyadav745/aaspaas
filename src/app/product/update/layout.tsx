import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Update Product',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
