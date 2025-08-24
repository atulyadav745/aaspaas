import { Metadata } from 'next'

type Props = {
  params: { category: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: {
      default: decodeURIComponent(params.category),
      template: `%s | ${decodeURIComponent(params.category)} - Aaspaas`,
    },
    // description: '',
    // openGraph: {
    //   images: [{ url: 'https://aaspaas.com/images/og-image.png' }],
    // },
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
