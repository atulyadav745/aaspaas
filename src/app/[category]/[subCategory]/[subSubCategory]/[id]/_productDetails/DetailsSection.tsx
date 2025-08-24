import React from 'react'
// import { Rating } from '@smastrom/react-rating'
import { IProduct } from '@/lib/types/products'
import CallToAction from './CallToAction'

interface Props {
  product: IProduct
  isOwner: boolean
}
const DetailsSection: React.FC<Props> = ({ product, isOwner }) => {
  return (
    <div className="md:w-auto px-5 flex-grow self-center lg:self-start mt-8 md:mt-0 !-mx-[1rem] lg:ml-4 py-5 md:py-0 flex flex-col z-10 lg:col-start-3 lg:col-end-6">
      <h2 className="whitespace-normal text-center md:text-left text-xl font-semibold">
        {product.title}
      </h2>
      <hr className="mt-1 hidden md:block" />
      <div className="flex items-start flex-wrap relative">
        <div className="flex-grow mt-6">
          <div className="flex items-center self-center">
            {/* <Rating
              value={product.starRating}
              style={{ maxWidth: 150 }}
              readOnly
            /> */}
            {/* <p className="text-sm text-palette-mute ml-2">
              {product.starRating} Star
            </p> */}
          </div>
          <h3 className="text-lg mt-2 font-medium underline underline-offset-2">
            Product Description :
          </h3>
          <div className="mt-4 text-lg">{product.description}</div>
        </div>
        <CallToAction product={product} isOwner={isOwner} />
      </div>
    </div>
  )
}

export default DetailsSection
