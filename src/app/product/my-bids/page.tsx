'use client'

import { IBid } from '@/lib/types/bid'
import { IProduct } from '@/lib/types/products'
import { useInfiniteQuery } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { toast } from 'sonner'
import ProductCard from '../_UI/productCard/productCard'
import ProductCardSkeleton from '../_UI/productCard/productCardSkeleton'
import { useCustomToasts } from '@/hooks/use-custom-toasts'
import { useRouter } from 'next13-progressbar'
import { useEffect, useRef } from 'react'
import { useIntersection } from '@mantine/hooks'

export interface IBidWithProduct extends IBid {
  product: IProduct
}

const Page = () => {
  const router = useRouter()
  const { loginToast } = useCustomToasts()
  const { isLoading, isFetchingNextPage, data, isError, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ['myBids'],
      queryFn: async ({ pageParam = 1 }) => {
        const { data } = await axios.get(
          `/api/product/mybids?page=${pageParam}`
        )
        return data
      },
      getNextPageParam: (_, pages) => {
        return pages.length + 1
      },
      onError: (err) => {
        // eslint-disable-next-line no-console
        console.log(err)
        if (err instanceof AxiosError && err.response?.status === 401) {
          loginToast()
          return router.replace(`/sign-in`)
        }
        toast.error('There was an error', {
          description: 'Could not get your bids',
        })
        return router.replace(`/`)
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

  const bids = data?.pages.flatMap((page) => page)

  return (
    <div className="container flex items-center h-full max-w-7xl mx-auto">
      <div className="relative bg-white w-full h-fit p-4 rounded-lg space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">My Bids</h1>
        </div>
        <hr className="h-px" />
        {isLoading && <ProductCardSkeleton count={3} />}
        {!isLoading && !isError && bids && bids.length === 0 && (
          <p>No bids found.</p>
        )}
        {!isLoading &&
          bids?.map((bid: IBidWithProduct, i) => {
            if (i === bids.length - 1) {
              return (
                <ProductCard
                  key={bid.product.id}
                  product={bid.product}
                  asBid={true}
                  myBids={true}
                  myBidAmount={bid.amount}
                  ref={ref}
                />
              )
            }
            return (
              <ProductCard
                key={bid.product.id}
                product={bid.product}
                asBid={true}
                myBids={true}
                myBidAmount={bid.amount}
              />
            )
          })}
        {isFetchingNextPage && <ProductCardSkeleton count={1} />}
      </div>
    </div>
  )
}

export default Page
