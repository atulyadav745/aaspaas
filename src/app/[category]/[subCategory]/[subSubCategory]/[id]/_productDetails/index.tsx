import dynamic from 'next/dynamic'
import React from 'react'
import { IProduct, TImage } from '@/lib/types/products'
import ImageSection from './ImageSection'
import DetailsSection from './DetailsSection'
// import Benefits from '@/components/Benefits'
const SimilarProducts = dynamic(() => import('./SimilarProducts'))

interface Props {
  product: IProduct
  similarProducts: IProduct[]
  isOwner: boolean
}
const ProductDetails: React.FC<Props> = ({
  product,
  similarProducts,
  isOwner,
}) => {
  const similarProductsList =
    similarProducts.length > 0 ? similarProducts.slice(0, 10) : []

  return (
    <div className="flex flex-col">
      <div className="w-full xl:max-w-[2100px] mx-auto">
        <div className="lg:grid lg:grid-cols-5 flex flex-col items-center md:items-start mt-8 relative gap-8">
          <ImageSection
            imgArray={product.images as TImage[]}
            product={product}
          />
          <DetailsSection product={product} isOwner={isOwner} />
        </div>
        {/* <div className="border-2 my-8">
          <Benefits />
        </div> */}
        {similarProductsList.length > 0 && (
          <SimilarProducts products={similarProductsList} />
        )}
      </div>
    </div>
  )
}

export default ProductDetails
