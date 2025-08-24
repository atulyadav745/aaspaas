'use client'

import { IProduct } from '@/lib/types/products'
import { useInfiniteQuery } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { toast } from 'sonner'
import ProductCard from '../../_UI/productCard/productCard'
import ProductCardSkeleton from '../../_UI/productCard/productCardSkeleton'
import { useCustomToasts } from '@/hooks/use-custom-toasts'
import { useRouter } from 'next13-progressbar'
import { useEffect, useRef } from 'react'
import { useIntersection } from '@mantine/hooks'
import { Icons } from '@/components/Icons'

const Listed = () => {
  const router = useRouter()
  const { loginToast } = useCustomToasts()
  const {
    data: listedDataQuery,
    isLoading: loadingListedQuery,
    fetchNextPage: fetchNextPageListed,
    isFetchingNextPage: isFetchingNextPageListed,
    hasNextPage: hasNextPageListed,
    isError: isErrorListedQuery,
    refetch: refetchListedQuery,
  } = useInfiniteQuery({
    queryKey: ['myProducts', 'listed'],
    queryFn: async ({ pageParam = 1 }) => {
      const { data } = await axios.get(
        `/api/product/my/listed?page=${pageParam}`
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
        description: 'Could not get your products',
      })
      return router.replace(`/`)
    },
  })

  const lastElementRefListed = useRef<HTMLElement>(null)
  const { ref: listedRef, entry: entryListed } = useIntersection({
    root: lastElementRefListed.current,
    threshold: 1,
  })

  useEffect(() => {
    if (entryListed?.isIntersecting) {
      fetchNextPageListed()
    }
  }, [entryListed, fetchNextPageListed])

  useEffect(() => {
    refetchListedQuery()
  }, [refetchListedQuery])

  const listedProductList = listedDataQuery?.pages.flatMap((page) => page)

  const renderListedProductList = () => {
    if (loadingListedQuery) return <ProductCardSkeleton count={4} />
    if (
      !loadingListedQuery &&
      !isErrorListedQuery &&
      (!listedProductList || listedProductList.length === 0)
    )
      return <Icons.notFound />
    return listedProductList?.map((product: IProduct, i) => {
      if (i === listedProductList.length - 1) {
        return (
          <ProductCard
            key={product.id}
            product={product}
            asBid={false}
            ref={listedRef}
          />
        )
      }
      return <ProductCard key={product.id} product={product} asBid={false} />
    })
  }

  return (
    <div className="space-y-4">
      <hr className="h-px bg-gray-200" />
      {renderListedProductList()}
      {hasNextPageListed && isFetchingNextPageListed && (
        <ProductCardSkeleton count={1} />
      )}
    </div>
  )
}

export default Listed
