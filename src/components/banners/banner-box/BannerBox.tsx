import React from 'react'
import DiscountCountdown from '@/components/ui/discountCountdown/DiscountCountdown'
import Link from 'next/link'
import BannerImage from './BannerImage'

interface Props {
  title: string
  description: string
  imgSrc: string
  imgWidth: number
  imgHeight: number
  numberOfDiscountDate: number
  buttonText: string
  href: string
}
const BannerBox: React.FC<Props> = ({
  title,
  description,
  imgSrc,
  imgWidth,
  imgHeight,
  numberOfDiscountDate,
  buttonText,
  href,
}) => {
  return (
    <div className="col-span-6 lg:col-span-6 flex  justify-center  shadow-2xl relative rounded-lg overflow-hidden dark:bg-gray-500/70 !dark:bg-blend-multiply">
      <BannerImage
        src={imgSrc}
        imgWidth={imgWidth}
        height={imgHeight}
        alt={title}
      />
      <div className="flex justify-between items-center sm:block absolute top-[15%]  sm:top-3  md:top-8  lg:top-2 2xl:top-6 sm:left-6 sm:w-[55%] md:w-1/2 lg:w-[55%] xl:w-1/2">
        <h3 className="text-palette-secondary text-xl font-bold sm:text-2xl sm:font-normal md:text-2xl 2xl:text-3xl mr-4  sm:pt-8 lg:pt-2 xl:pt-8">
          {`${title}`}
        </h3>
        <p className="hidden sm:block text-palette-secondary/80 leading-6 lg:text-[12px] xl:text-base my-2 sm:my-4 lg:my-2 2xl:my-4">
          {`${description}`}
        </p>
        <Link
          href={href}
          className="py-2 px-3 sm:py-3 lg:py-2 xl:py-3 sm:px-6 rounded-lg bg-palette-primary/90 hover:bg-palette-primary/100 transition-all duration-300 shadow-lg 2xl:mt-4 mr-auto sm:ml-14 sm:mr-0  inline-block  text-palette-side text-[12px]"
        >
          {`${buttonText}`}
        </Link>
      </div>
      <DiscountCountdown targetDate={numberOfDiscountDate} />
    </div>
  )
}

export default BannerBox
