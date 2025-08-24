import { Metadata } from 'next'

type Props = {
  params: {
    category: string
    subCategory: string
    subSubCategory: string
    id: string
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const url =
    process.env.NEXT_PUBLIC_URL + `/api/product/detail?id=${params.id}`
  const post = await fetch(url)
    .then((res) => res.json())
    .catch((err) => {
      // eslint-disable-next-line no-console
      console.error(err)
      return {
        product: {
          title: 'Product not found',
          description: 'Product not found',
        },
      }
    })
  return {
    title: post.product.title,
    description: post.product.description,
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
