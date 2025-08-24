'use client'

import type { NextPage } from 'next'
import axios from 'axios'
import { toast } from 'sonner'
import Card from '@/components/ui/card/Card'
import CardSkeleton from '@/components/ui/card/CardSkeleton'
import { IProduct } from '@/lib/types/products'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { useIntersection } from '@mantine/hooks'
import Spinner from '@/components/Spinner'

const Latest: NextPage = () => {
  const { isLoading, isFetchingNextPage, data, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ['latest'],
      queryFn: async ({ pageParam = 1 }) => {
        const { data } = await axios.get(
          `/api/product/latest?page=${pageParam}`
        )
        return data
      },
      getNextPageParam: (_, pages) => {
        return pages.length + 1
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

  const lastPostRef = useRef<HTMLElement>(null)
  const { ref, entry } = useIntersection({
    root: lastPostRef.current,
    threshold: 1,
  })
  useEffect(() => {
    if (entry?.isIntersecting) {
      fetchNextPage()
    }
  }, [entry, fetchNextPage])

  const products = data?.pages.flatMap((page) => page)
  return (
    <div>
      <div className="grid gap-3 md:gap-4 lg:gap-6 xl:gap-8 2xl:gap-10 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 2xl:grid-cols-5">
        {isLoading && <CardSkeleton count={4} />}
        {!isLoading &&
          products?.map((product: IProduct, i) => {
            if (i === products.length - 1) {
              return <Card product={product} key={product.id} ref={ref} />
            }
            return <Card product={product} key={product.id} />
          })}
      </div>
      {isFetchingNextPage && <Spinner />}
    </div>
  )
}

export default Latest
