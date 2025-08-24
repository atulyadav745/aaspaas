'use client'

import ProductList from '@/app/_UI/productList/ProductList'
import ProductListSkeleton from '@/app/_UI/productList/ProductListSkeleton'
import { useInfiniteQuery } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { useRouter } from 'next13-progressbar'
import { toast } from 'sonner'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { useEffect, useRef } from 'react'
import { useIntersection } from '@mantine/hooks'
import { Icons } from '@/components/Icons'

type Props = {
  params: { category: string }
}

const Category = ({ params }: Props) => {
  const router = useRouter()

  const { isLoading, isFetchingNextPage, data, isError, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ['productCategory', params.category],
      queryFn: async ({ pageParam = 1 }) => {
        const { data } = await axios.get(
          `/api/product/detail?category=${params.category}&page=${pageParam}`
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
          if (err.response?.status === 400) {
            toast.error('Could not get the product', {
              description: 'Missing category',
            })
            return router.replace(`/`)
          }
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
      <Breadcrumb isId={false} />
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

export default Category
