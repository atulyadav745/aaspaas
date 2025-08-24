import React from 'react'
import { IProduct } from '@/lib/types/products'
import SectionTitle from '@/components/ui/SectionTitle'
import Card from '@/components/ui/card/Card'
import Link from 'next/link'
import { useWindowDimensions } from '@/hooks/useWindowDimensions'

interface Props {
  products: IProduct[]
}
const SimilarProducts: React.FC<Props> = ({ products }) => {
  const { width } = useWindowDimensions()
  let numProductToShow = width >= 1536 ? 12 : 8

  return (
    <div className="mx-auto my-4 flex flex-col md:my-8 xl:max-w-[2130px]">
      <SectionTitle title={'Similar Products'} />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:gap-6 xl:gap-8 2xl:grid-cols-5 2xl:gap-10">
        {products.slice(0, numProductToShow).map((product: IProduct) => {
          return <Card key={product.title} product={product} />
        })}
      </div>

      <div className="text-center">
        <Link
          href="/product/latest"
          className="mt-8 inline-block rounded-xl bg-palette-primary px-8 py-3 text-sm text-palette-side shadow-lg md:px-12 md:text-base"
        >
          See All Similar Products
        </Link>
      </div>
    </div>
  )
}

export default SimilarProducts
