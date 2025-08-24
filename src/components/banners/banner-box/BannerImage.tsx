'use client'

import Image from 'next/image'
import { useWindowDimensions } from '@/hooks/useWindowDimensions'

interface BannerImageProp {
  src: string
  imgWidth: number
  height: number
  alt: string
}

const BannerImage = ({ src, imgWidth, height, alt }: BannerImageProp) => {
  const { width } = useWindowDimensions()
  let imageWidth = width >= 2000 ? 1300 : imgWidth
  return (
    <Image
      src={src}
      width={imageWidth}
      height={height}
      alt={alt}
      priority={true}
      className="drop-shadow-lg object-cover w-full object-center hover:scale-110 transition duration-1000"
    />
  )
}

export default BannerImage
