import Image from 'next/image'
import { FC } from 'react'
import { IProduct, TImage } from '@/lib/types/products'
import ProductPageActions from './ProductPageActions'
import { Carousel as Slider } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'
import { FaArrowCircleLeft, FaArrowCircleRight } from 'react-icons/fa'

interface Props {
  imgArray: TImage[]
  product: IProduct
}
const ImageSection: FC<Props> = ({ imgArray, product }) => {
  return (
    <div className="flex items-start rounded-lg w-full md:w-auto lg:col-span-2 justify-center">
      <ProductPageActions product={product} />
      <Slider
        className="lg:w-full md:w-1/2 xs:w-3/4 w-full"
        infiniteLoop
        showStatus={false}
        showIndicators={true}
        swipeable={true}
        emulateTouch={true}
        useKeyboardArrows={true}
        renderArrowPrev={(clickHandler, hasPrev) => {
          return (
            <div
              className={`${
                hasPrev ? 'absolute' : 'hidden'
              } top-1/2 left-0 -translate-y-1/2 flex justify-center items-center p-3 py-10 opacity-30 hover:opacity-100 cursor-pointer z-20`}
              onClick={clickHandler}
            >
              <FaArrowCircleLeft className="w-8 h-8 text-white" />
            </div>
          )
        }}
        renderArrowNext={(clickHandler, hasNext) => {
          return (
            <div
              className={`${
                hasNext ? 'absolute' : 'hidden'
              } top-1/2 right-0 -translate-y-1/2 flex justify-center items-center p-3 py-10 opacity-30 hover:opacity-100 cursor-pointer z-20`}
              onClick={clickHandler}
            >
              <FaArrowCircleRight className="w-8 h-8 text-white" />
            </div>
          )
        }}
      >
        {imgArray.map((item, idx) => {
          return (
            <div key={idx} className="w-auto rounded-lg">
              <Image
                src={item.url}
                alt="product img"
                width={1000}
                height={1000}
                priority={true}
                className="rounded-lg"
              />
            </div>
          )
        })}
      </Slider>
    </div>
  )
}

export default ImageSection
