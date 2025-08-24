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

const Sold = () => {
  const router = useRouter()
  const { loginToast } = useCustomToasts()

  const {
    data: soldDataQuery,
    isLoading: loadingSoldQuery,
    fetchNextPage: fetchNextPageSold,
    isFetchingNextPage: isFetchingNextPageSold,
    hasNextPage: hasNextPageSold,
    isError: isErrorSoldQuery,
    refetch: refetchSoldQuery,
  } = useInfiniteQuery({
    queryKey: ['myProducts', 'sold'],
    queryFn: async ({ pageParam = 1 }) => {
      const { data } = await axios.get(`/api/product/my/sold?page=${pageParam}`)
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

  const lastElementRefSold = useRef<HTMLElement>(null)

  const { ref: soldRef, entry: entrySold } = useIntersection({
    root: lastElementRefSold.current,
    threshold: 1,
  })

  useEffect(() => {
    if (entrySold?.isIntersecting) {
      fetchNextPageSold()
    }
  }, [fetchNextPageSold, entrySold])

  useEffect(() => {
    refetchSoldQuery()
  }, [refetchSoldQuery])

  const soldProductList = soldDataQuery?.pages.flatMap((page) => page)

  const renderSoldProductList = () => {
    if (loadingSoldQuery) return <ProductCardSkeleton count={4} />
    if (
      !loadingSoldQuery &&
      !isErrorSoldQuery &&
      (!soldProductList || soldProductList.length === 0)
    )
      return <Icons.notFound />
    return soldProductList?.map((product: IProduct, i) => {
      if (i === soldProductList.length - 1) {
        return (
          <ProductCard
            key={product.id}
            product={product}
            asBid={false}
            ref={soldRef}
          />
        )
      }
      return <ProductCard key={product.id} product={product} asBid={false} />
    })
  }

  return (
    <div className="space-y-4">
      <hr className="h-px bg-gray-200" />
      {renderSoldProductList()}
      {hasNextPageSold && isFetchingNextPageSold && (
        <ProductCardSkeleton count={1} />
      )}
    </div>
  )
}

export default Sold
