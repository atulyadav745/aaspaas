'use client'

import { Carousel as Slider } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'
import { sliderContent } from '@/mock/slider'
import Image from 'next/image'
import { FaArrowCircleLeft, FaArrowCircleRight } from 'react-icons/fa'
import { useWindowDimensions } from '@/hooks/useWindowDimensions'

export default function Carousel() {
  const { width } = useWindowDimensions()
  let toShow = width >= 700 ? true : false
  return (
    <div className="relative rounded-lg lg:mb-16">
      <div>
        <Slider
          className="rounded-lg"
          infiniteLoop
          showStatus={false}
          showIndicators={false}
          showThumbs={false}
          autoPlay
          swipeable={true}
          emulateTouch={true}
          useKeyboardArrows={true}
          showArrows={toShow}
          renderArrowPrev={(clickHandler, hasPrev) => {
            return (
              <div
                className={`${
                  hasPrev ? 'absolute' : 'hidden'
                } bottom-0 left-0 top-0 z-20 flex cursor-pointer items-center justify-center p-3 opacity-30 hover:opacity-100`}
                onClick={clickHandler}
              >
                <FaArrowCircleLeft className="h-8 w-8 text-white" />
              </div>
            )
          }}
          renderArrowNext={(clickHandler, hasNext) => {
            return (
              <div
                className={`${
                  hasNext ? 'absolute' : 'hidden'
                } bottom-0 right-0 top-0 z-20 flex cursor-pointer items-center justify-center p-3 opacity-30 hover:opacity-100`}
                onClick={clickHandler}
              >
                <FaArrowCircleRight className="h-8 w-8 text-white" />
              </div>
            )
          }}
        >
          {sliderContent.map((item, idx) => {
            return (
              <div key={idx} className="w-auto rounded-lg">
                <Image
                  src={item.src}
                  alt={item.alt}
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
    </div>
  )
}
