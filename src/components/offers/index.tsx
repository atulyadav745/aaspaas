'use client'

import CarouselBox from '@/components/offers/CarouselBox'
import { IProduct } from '@/lib/types/products'
import CarouselBoxCard from '@/components/offers/CarouselBoxCard'
import CarouselBoxCardSkeleton from '@/components/offers/CarouselBoxCardSkeleton'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import 'keen-slider/keen-slider.min.css'
import { useKeenSlider } from 'keen-slider/react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Icons } from '@/components/Icons'
import { useWindowDimensions } from '@/hooks/useWindowDimensions'
import { FaArrowCircleLeft, FaArrowCircleRight } from 'react-icons/fa'

const Offers = () => {
  const { width } = useWindowDimensions()
  const {
    isFetching,
    data: OfferProducts,
    isError,
  } = useQuery({
    queryKey: ['randomProducts'],
    queryFn: async () => {
      const { data } = await axios.get(`/api/product/random`)
      return data
    },
    onError: (err) => {
      // eslint-disable-next-line no-console
      console.log(err)
      toast.error('There was an error', {
        description:
          'Could not get the latest products. Please refresh the page',
      })
    },
  })

  const [currentSlide, setCurrentSlide] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const animation = { duration: 30000, easing: (t: number) => t }
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    breakpoints: {
      '(min-width: 320px)': {
        slides: { origin: 'auto', perView: 2, spacing: 5 },
      },
      '(min-width: 768px)': {
        slides: { origin: 'auto', perView: 5, spacing: 5 },
      },
      '(min-width: 1700px)': {
        slides: { origin: 'auto', perView: 6, spacing: 8 },
      },
      '(min-width: 2100px)': {
        slides: { origin: 'auto', perView: 7, spacing: 10 },
      },
    },
    initial: 0,
    loop: true,
    mode: 'snap',
    renderMode: 'performance',
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel)
    },
    created(s) {
      setLoaded(true)
      s.moveToIdx(9, true, animation)
    },
    updated(s) {
      s.moveToIdx(s.track.details.abs + 9, true, animation)
    },
    animationEnded(s) {
      s.moveToIdx(s.track.details.abs + 9, true, animation)
    },
  })

  function Arrow(props: {
    disabled: boolean
    left?: boolean
    // eslint-disable-next-line no-unused-vars
    onClick: (e: any) => void
  }) {
    const disabeld = props.disabled ? 'text-gray-900' : ''
    return (
      <>
        {props.left && (
          <div
            className={`absolute bottom-0 left-0 top-0 z-20 hidden cursor-pointer items-center justify-center p-3 opacity-50 hover:opacity-100 lg:flex`}
            onClick={props.onClick}
          >
            <FaArrowCircleLeft className={`h-8 w-8 text-black ${disabeld}`} />
          </div>
        )}
        {!props.left && (
          <div
            className={`absolute bottom-0 right-0 top-0 z-20 hidden cursor-pointer items-center justify-center p-3 opacity-50 hover:opacity-100 lg:flex`}
            onClick={props.onClick}
          >
            <FaArrowCircleRight className={`h-8 w-8 text-black ${disabeld}`} />
          </div>
        )}
      </>
    )
  }

  let perView
  if (width >= 2100) {
    perView = 7
  } else if (width >= 1700) {
    perView = 6
  } else if (width >= 768) {
    perView = 5
  } else {
    perView = 2
  }

  return (
    <div className="mx-auto w-full md:mt-10 xl:max-w-[2100px]">
      <CarouselBox title="Recommended Products" full={true}>
        {isFetching && <CarouselBoxCardSkeleton count={perView} />}
        {!isFetching &&
          !isError &&
          OfferProducts &&
          OfferProducts.length === 0 && <Icons.notFound />}
        {!isFetching &&
          !isError &&
          OfferProducts &&
          OfferProducts.length > 0 && (
            <div ref={sliderRef} className="keen-slider">
              {loaded && instanceRef.current && (
                <Arrow
                  left
                  onClick={(e: any) =>
                    e.stopPropagation() || instanceRef.current?.prev()
                  }
                  disabled={currentSlide === 0}
                />
              )}
              {OfferProducts.map((product: IProduct) => {
                return <CarouselBoxCard key={product.id} product={product} />
              })}
              {loaded && instanceRef.current && (
                <Arrow
                  onClick={(e: any) =>
                    e.stopPropagation() || instanceRef.current?.next()
                  }
                  disabled={
                    currentSlide ===
                    instanceRef.current.track.details.slides.length - 1
                  }
                />
              )}
            </div>
          )}
      </CarouselBox>
    </div>
  )
}

export default Offers
