'use client'

import { IProduct } from '@/lib/types/products'
import { useInfiniteQuery } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { toast } from 'sonner'
import ProductCard from './_UI/unVerifiedProductCard/productCard'
import ProductCardSkeleton from '@/app/product/_UI/productCard/productCardSkeleton'
import { useCustomToasts } from '@/hooks/use-custom-toasts'
import { useRouter } from 'next13-progressbar'
import { useEffect, useRef } from 'react'
import { useIntersection } from '@mantine/hooks'
import { Icons } from '@/components/Icons'

const Page = () => {
  const router = useRouter()
  const { loginToast } = useCustomToasts()
  const { isLoading, isFetchingNextPage, data, isError, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ['unVerifiedProducts'],
      queryFn: async ({ pageParam = 1 }) => {
        const { data } = await axios.get(`/api/auth/admin?page=${pageParam}`)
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
        if (err instanceof AxiosError && err.response?.status === 403) {
          toast.warning('You are not Admin', {
            description: 'You are not authorized to view this page',
          })
          return router.replace(`/`)
        }
        toast.error('There was an error', {
          description: 'Could not get your products',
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

  const productList = data?.pages.flatMap((page) => page)
  return (
    <div className="container flex items-center h-full max-w-7xl mx-auto">
      <div className="relative bg-white w-full h-fit p-4 rounded-lg space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">UnVerified Products</h1>
        </div>
        <hr className="h-px" />
        {isLoading && <ProductCardSkeleton count={4} />}
        {!isLoading && !isError && productList && productList.length === 0 && (
          <Icons.notFound />
        )}
        {!isLoading &&
          !isError &&
          productList?.map((product: IProduct, i) => {
            if (i === productList.length - 1) {
              return (
                <ProductCard key={product.id} product={product} ref={ref} />
              )
            }
            return <ProductCard key={product.id} product={product} />
          })}
        {isFetchingNextPage && <ProductCardSkeleton count={1} />}
      </div>
    </div>
  )
}

export default Page
