import dynamic from 'next/dynamic'
const Offers = dynamic(() => import('@/components/offers'), { ssr: true })
import Carousel from '@/components/Carousel'
const Category = dynamic(() => import('@/components/category'))
const Newest = dynamic(() => import('@/components/Newest'), { ssr: true })
import CallToAction from '@/components/CallToAction'
import Ticker from '@/components/Ticker'

export default function Home() {
  return (
    <>
      <Ticker />
      <Carousel />
      <CallToAction />
      <Offers />
      <Category />
      <Newest />
    </>
  )
}
