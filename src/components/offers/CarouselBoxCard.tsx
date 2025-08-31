import React from 'react'
import Image from 'next/image'
import { IProduct } from '@/lib/types/products'
import Link from 'next/link'
import ProductPrice from '@/components/ui/ProductPrice'

interface Props {
  product: IProduct
}

const CarouselBoxCard: React.FC<Props> = ({ product }) => {
  return (
    <div className="keen-slider__slide w-full h-full px-2 my-2">
      <Link
        href={`/${product.category}/${product.subCategory}/${product.subSubCategory}/${product.id}`}
        className="flex flex-col w-full p-3 shadow-lg backdrop-filter backdrop-blur-[10px] bg-palette-card/80 rounded-md"
      >
        <div className="text-center flex-grow flex justify-center">
            <Image
              src={product.images && product.images.length > 0 ? product.images[0].url : '/placeholder.jpg'}
              alt="laptop image"
              width={200}
              height={185}
              className="object-contain hover:scale-105 transition-transform !p-2"
            />
        </div>
        <p className="truncate">{product.title}</p>
        <ProductPrice price={product.price} />
      </Link>
    </div>
  )
}

export default CarouselBoxCard
