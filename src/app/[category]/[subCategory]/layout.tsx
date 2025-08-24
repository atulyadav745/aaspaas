import { Metadata } from 'next'

type Props = {
  params: { category: string; subCategory: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: {
      default: decodeURIComponent(params.subCategory),
      template: `%s | ${decodeURIComponent(
        params.subCategory
      )} | ${decodeURIComponent(params.category)} - Aaspaas`,
    },
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
