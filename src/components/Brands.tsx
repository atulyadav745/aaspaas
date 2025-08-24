import React from 'react'
import { brandContent } from '@/mock/brand'
import Slider from 'react-slick'
import SectionTitle from '@/components/ui/SectionTitle'
import Image from 'next/image'
const Brands = () => {
  const settings = {
    infinite: true,
    speed: 6000,
    slidesToShow: 8,
    slidesToScroll: 4,
    autoplay: true,
    autoplaySpeed: 8000,
    cssEase: 'linear',
    swipeToSlide: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
    ],
  }
  const brandItems: React.ReactNode[] = brandContent.map((brandItem) => (
    <div
      key={brandItem.id}
      className="relative flex items-center p-3 lg:p-2 shadow-md lg:shadow-xl"
    >
      <Image
        src={brandItem.imgSrc}
        width={300}
        height={175}
        alt={brandItem.name}
      />
      <div className="absolute dark:inset-0 dark:bg-slate-800/40"></div>
    </div>
  ))
  return (
    <div className="p-1 my-4 md:my-8 text-center">
      <SectionTitle title={'Popular Brands'} />
      <Slider {...settings}>{brandItems as any}</Slider>
    </div>
  )
}

export default Brands
