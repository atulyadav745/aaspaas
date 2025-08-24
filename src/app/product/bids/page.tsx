'use client'
import { IBid } from '@/lib/types/bid'
import { useInfiniteQuery } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { toast } from 'sonner'
import ProductCard from '../_UI/productCard/productCard'
import BidCard from '../_UI/BidCard'
import ProductCardSkeleton from '../_UI/productCard/productCardSkeleton'
import { useSearchParams } from 'next/navigation'
import { useCustomToasts } from '@/hooks/use-custom-toasts'
import { useRouter } from 'next13-progressbar'
import { useEffect, useRef } from 'react'
import { useIntersection } from '@mantine/hooks'

const Page = () => {
  const productID = useSearchParams().get('productID')
  const router = useRouter()
  const { loginToast } = useCustomToasts()

  const { isLoading, isFetchingNextPage, data, isError, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ['eachProductBids', productID],
      queryFn: async ({ pageParam = 1 }) => {
        const { data } = await axios.get(
          `/api/product/bids?productID=${productID}&page=${pageParam}`
        )
        return data
      },
      getNextPageParam: (_, pages) => {
        return pages.length + 1
      },
      onError: (err) => {
        // eslint-disable-next-line no-console
        console.log(err)
        if (err instanceof AxiosError) {
          if (err.response?.status === 401) {
            loginToast()
            return router.replace(`/sign-in`)
          }
          if (err.response?.status === 400) {
            toast.error('Could not get the bids', {
              description: 'Missing productID',
            })
            return router.replace(`/product/my`)
          }
          if (err.response?.status === 404) {
            toast.error('Something went wrong.', {
              description: 'Could not find the products.',
            })
            return router.replace(`/product/my`)
          }
        }

        toast.error('There was an error', {
          description: 'Could not get your bids',
        })
        return router.replace(`/product/my`)
      },
    })

  useEffect(() => {
    if (!productID) {
      router.replace(`/product/my`)
      setTimeout(() => {
        toast.warning('Could not get the bids', {
          description: 'Missing productID',
        })
      }, 100)
    }
  }, [productID, router])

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

  const incomingData = data?.pages.flatMap((page) => page)[0]

  return (
    <div className="container flex items-center h-full max-w-7xl mx-auto">
      <div className="relative bg-white w-full h-fit p-4 rounded-lg space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">Product Details</h1>
        </div>
        <hr className="h-px" />
        {isLoading && <ProductCardSkeleton count={1} />}
        {!isLoading && !isError && incomingData?.product && (
          <ProductCard product={incomingData?.product} asBid={true} />
        )}
        <hr className="h-px" />
        <h1 className="text-2xl font-semibold">Requested Bids</h1>
        {isLoading && <ProductCardSkeleton count={2} />}
        {!isLoading &&
          !isError &&
          incomingData &&
          incomingData.bids &&
          incomingData.bids.length === 0 && <p>No Bids found</p>}
        {!isLoading &&
          !isError &&
          incomingData &&
          incomingData.bids &&
          incomingData.bids.length > 0 &&
          incomingData.bids.map((bid: IBid, i: number) => {
            if (i === incomingData.bids.length - 1) {
              return <BidCard bid={bid} key={i} ref={ref} />
            }
            return <BidCard bid={bid} key={i} />
          })}
        {isFetchingNextPage && <ProductCardSkeleton count={1} />}
      </div>
    </div>
  )
}

export default Page
