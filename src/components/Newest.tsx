'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Card from '@/components/ui/card/Card'
import CardSkeleton from '@/components/ui/card/CardSkeleton'
import { IProduct } from '@/lib/types/products'
import SectionTitle from '@/components/ui/SectionTitle'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { toast } from 'sonner'
import { useIntersection } from '@mantine/hooks'
import { Icons } from '@/components/Icons'
import { useWindowDimensions } from '@/hooks/useWindowDimensions'

const Newest = () => {
  const { width } = useWindowDimensions()

  let count = 1
  if (width >= 1536) {
    count = 5
  } else if (width >= 768) {
    count = 4
  } else if (width >= 640) {
    count = 3
  } else {
    count = 2
  }

  const [shouldRender, setShouldRender] = useState(false)
  const newestRef = useRef<HTMLElement>(null)
  const { ref, entry } = useIntersection({
    root: newestRef.current,
    threshold: 0.1,
  })

  useEffect(() => {
    if (entry?.isIntersecting) {
      setShouldRender(true)
    }
  }, [entry])

  const {
    isFetching,
    data: newestProducts,
    isError,
  } = useQuery({
    queryKey: ['latestProducts'],
    queryFn: async () => {
      const { data } = await axios.get(`/api/product/latest?count=${10}`)
      return data
    },
    enabled: shouldRender,
    onError: (err) => {
      // eslint-disable-next-line no-console
      console.log(err)
      toast.error('There was an error', {
        description:
          'Could not get the latest products. Please refresh the page',
      })
    },
  })

  if (!shouldRender) {
    return (
      <div
        ref={ref}
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:gap-6 xl:gap-8 2xl:grid-cols-5 2xl:gap-10"
      >
        <CardSkeleton count={count} />
      </div>
    )
  }

  return (
    <div className="mx-auto my-4 flex flex-col md:my-8 xl:max-w-[2130px]">
      <SectionTitle title={'Newest Arrivals'} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:gap-6 xl:gap-8 2xl:grid-cols-5 2xl:gap-10">
        {isFetching && <CardSkeleton count={count} />}
        {!isFetching &&
          !isError &&
          newestProducts &&
          newestProducts.length === 0 && <Icons.notFound />}
        {!isFetching &&
          !isError &&
          newestProducts &&
          newestProducts.length > 0 &&
          newestProducts.map((product: IProduct) => {
            return <Card key={product.title} product={product} />
          })}
      </div>

      <div className="text-center">
        <Link
          href="/product/latest"
          className="mt-8 inline-block rounded-xl bg-palette-primary px-8 py-3 text-sm text-palette-side shadow-lg md:px-12 md:text-base"
        >
          See All New Products
        </Link>
      </div>
    </div>
  )
}

export default Newest
