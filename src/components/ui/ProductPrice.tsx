import React from 'react'

interface Props {
  price: number
  isLargeSize?: boolean
}
const ProductPrice: React.FC<Props> = ({ price, isLargeSize = false }) => {
  //style base on component position
  const textMainPriceSize = isLargeSize
    ? 'text-xl md:text-3xl'
    : 'text-md md:text-lg'

  return (
    <div>
      <div className={`flex self-start text-left mt-2`}>
        <div
          className={`flex flex-row items-center ${textMainPriceSize} font-bold no-underline`}
        >
          <span>₹ {price}</span>
        </div>
      </div>
    </div>
  )
}

export default ProductPrice
