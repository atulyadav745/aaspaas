'use client'

import ProductDetails from './_productDetails'
import ProductDetailsSkeleton from './_productDetails/ProductDetailsSkeleton'
import { useQuery } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { toast } from 'sonner'
import { useRouter } from 'next13-progressbar'
import Breadcrumb from '@/components/ui/Breadcrumb'

type Props = {
  params: {
    category: string
    subCategory: string
    subSubCategory: string
    id: string
  }
}

const ProductDetailsPage = ({ params }: Props) => {
  const router = useRouter()

  const { isFetching, data, isError } = useQuery({
    queryKey: ['productID', params.id],
    queryFn: async () => {
      const { data } = await axios.get(`/api/product/detail?id=${params.id}`)
      return data
    },
    onError: (err) => {
      // eslint-disable-next-line no-console
      console.log(err)
      if (err instanceof AxiosError) {
        if (err.response?.status === 400) {
          toast.error('Could not get the product', {
            description: 'Missing productID',
          })
          return router.replace(`/`)
        }
        if (err.response?.status === 404) {
          toast.error('Could not get the product', {
            description: 'Invalid productID',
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
  return (
    <div>
      {isFetching && <ProductDetailsSkeleton />}
      {!isFetching && !isError && data?.product && (
        <>
          <Breadcrumb isId={true} title={data.product.title} />
          <ProductDetails
            product={data.product}
            similarProducts={data.similarProducts}
            isOwner={data.isOwner}
          />
        </>
      )}
    </div>
  )
}

export default ProductDetailsPage
