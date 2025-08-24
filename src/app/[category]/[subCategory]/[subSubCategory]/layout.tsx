import { Metadata } from 'next'

type Props = {
  params: { category: string; subCategory: string; subSubCategory: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: {
      default: decodeURIComponent(params.subSubCategory),
      template: `%s | ${decodeURIComponent(
        params.subSubCategory
      )} | ${decodeURIComponent(params.subCategory)} | ${decodeURIComponent(
        params.category
      )} - Aaspaas`,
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
