'use client'

import ProductList from '@/app/_UI/productList/ProductList'
import ProductListSkeleton from '@/app/_UI/productList/ProductListSkeleton'
import { useInfiniteQuery } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { toast } from 'sonner'
import { useRouter } from 'next13-progressbar'
import { useEffect, useRef } from 'react'
import { useIntersection } from '@mantine/hooks'
import { Icons } from '@/components/Icons'

type Props = {
  params: { query: string }
}

const Search = ({ params }: Props) => {
  const router = useRouter()

  const { isLoading, isFetchingNextPage, data, isError, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ['productSearch', params.query],
      queryFn: async ({ pageParam = 1 }) => {
        const { data } = await axios.get(
          `/api/product/search?q=${params.query}&page=${pageParam}`
        )
        return data
      },
      getNextPageParam: (_, pages) => {
        return pages.length + 1
      },
      onError: (err) => {
        // eslint-disable-next-line no-console
        console.log(err)
        if (err instanceof AxiosError && err.response?.status === 400) {
          toast.error('Could not get the products', {
            description: 'Missing search query',
          })
          return router.replace(`/`)
        }
        toast.error('There was an error', {
          description: 'Could not get the products',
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

  const products = data?.pages.flatMap((page) => page)

  return (
    <div>
      {isLoading && <ProductListSkeleton />}
      {!isLoading && !isError && products && products.length === 0 && (
        <Icons.notFound />
      )}
      {!isLoading && !isError && products && products.length > 0 && (
        <ProductList
          productList={products}
          isFetchingNextPage={isFetchingNextPage}
          ref={ref}
        />
      )}
    </div>
  )
}

export default Search
