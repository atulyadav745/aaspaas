import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
// import { Rating } from '@smastrom/react-rating'
import { IProduct } from '@/lib/types/products'
import CardActions from './CardActions'
import { truncateString } from '@/utilities/truncate'

interface Props {
  product: IProduct
}

const Card: React.ForwardRefRenderFunction<HTMLDivElement, Props> = (
  { product },
  ref
) => {
  return (
    <div
      ref={ref}
      className="shadow-xl my-1 mr-2 bg-palette-card rounded-xl flex relative flex-col"
    >
      <Link
        href={`/${product.category}/${product.subCategory}/${product.subSubCategory}/${product.id}`}
        className="flex items-center flex-grow flex-col relative w-full gap-3"
      >
        <div className="w-full relative bg-slate-400/30 px-2 py-2 rounded-t-xl flex flex-col justify-between items-center">
          {/* <Image
            src={product.images[0].url}
            width={0}
            height={0}
            alt={product.title}
            sizes="100vw"
            className="w-full h-auto drop-shadow-xl object-contain hover:scale-95 transition-transform duration-300 ease-in-out !py-2"
          /> */}
          <>product image will be shown here</>
        </div>
        <div className="flex flex-col flex-grow gap-2 justify-evenly w-full px-2 mr-0">
          {/* <div className="self-center">
            <Rating
              value={product.starRating}
              style={{ maxWidth: 100 }}
              readOnly
            />
          </div> */}
          <h3 className="text-sm xl:text-base text-center text-palette-mute">
            {truncateString(product.title, 50)}
          </h3>
          <div className="items-center text-base md:text-lg font-bold no-underline">
            <span>₹ {product.price}</span>
          </div>
        </div>
      </Link>

      <CardActions product={product} />
    </div>
  )
}

Card.displayName = 'ProductCard'

export default React.forwardRef(Card)
