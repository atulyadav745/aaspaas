'use client'
import React from 'react'
import { Button } from '@/components/ui/Button'
import Image from 'next/image'
import { IProduct } from '@/lib/types/products'
import { useRouter } from 'next13-progressbar'
import { useMutation } from '@tanstack/react-query'
import { useQueryClient } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { useCustomToasts } from '@/hooks/use-custom-toasts'
import { toast } from 'sonner'
import { Carousel as Slider } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'

type ProductCardProps = {
  product: IProduct
  ref?: React.Ref<HTMLDivElement>
}

const ProductCard: React.ForwardRefRenderFunction<
  HTMLDivElement,
  ProductCardProps
> = ({ product }, ref) => {
  const router = useRouter()
  const queryClient = useQueryClient()
  const { loginToast } = useCustomToasts()

  const { mutate: markAsVerified, isLoading } = useMutation({
    mutationKey: ['markVerified'],
    mutationFn: async ({ productID }: { productID: string }) => {
      const { data } = await axios.put(`/api/auth/admin?productID=${productID}`)
      return data
    },
    onError: (err) => {
      // eslint-disable-next-line no-console
      console.log(err)
      if (err instanceof AxiosError) {
        if (err.response?.status === 401) {
          loginToast()
          return router.replace(`/sign-in`)
        }
        if (err.response?.status === 403) {
          toast.warning('You are not Admin', {
            description: 'You are not authorized to view this page',
          })
          return router.replace(`/`)
        }
        if (err.response?.status === 400) {
          return toast.error('Product ID Is Missing', {
            description: 'Please add ProductID',
          })
        }
        if (err.response?.status === 404) {
          return toast.error('No Product Found', {
            description: 'Could not find the product',
          })
        }
      }
      return toast.error('There was an error. Please try again', {
        description: 'Could mark the product as verified',
      })
    },
    onSuccess: ({ product }) => {
      toast.success(`${product.title} Updated Successfully`)
      queryClient.invalidateQueries(['unVerifiedProducts'])
    },
  })

  const { mutate: deleteProduct, isLoading: isDeleting } = useMutation({
    mutationKey: ['deleteProduct'],
    mutationFn: async ({ productID }: { productID: string }) => {
      const { data } = await axios.delete(
        `/api/product/remove?productID=${productID}`
      )
      return data
    },
    onError: (err) => {
      // eslint-disable-next-line no-console
      console.log(err)
      if (err instanceof AxiosError) {
        if (err.response?.status === 401) {
          loginToast()
          return router.replace(`/sign-in`)
        }
        if (err.response?.status === 422) {
          return toast.error('Invalid Product Details', {
            description: err.message,
          })
        }
      }
      toast.error('There was an error', {
        description: 'Could not update your product',
      })
    },
    onSuccess: () => {
      toast.success(`Product Deleted Successfully`, {
        description: 'The product is removed successfully',
      })
      queryClient.invalidateQueries(['unVerifiedProducts'])
    },
  })

  return (
    <div
      ref={ref}
      className="bg-gray-50 p-6 border rounded-lg shadow-xl mb-4 msm:flex gap-10 msm:flex-col grid grid-cols-4"
    >
      <Slider
        infiniteLoop
        showStatus={false}
        showIndicators={false}
        showThumbs={false}
        autoPlay
        swipeable={true}
        emulateTouch={true}
        useKeyboardArrows={true}
        className="flex justify-center col-span-1"
      >
        {product.images.map((item, idx) => {
          return (
            <div key={idx} className="w-auto">
              <Image
                src={item.url}
                alt={product.title}
                width={200}
                height={200}
                className="object-cover duration-[150ms] ease-in transform-gpu rounded-lg w-auto"
              />
            </div>
          )
        })}
      </Slider>
      <div className="w-full flex flex-col justify-evenly col-start-2 col-end-5">
        <div className="flex flex-row justify-between">
          <h2 className="text-xl font-semibold mb-2 inline">{product.title}</h2>
        </div>
        <hr className="h-2 border-t-2" />
        <p className="text-gray-600 mb-4">{product.description}</p>
        <div>
          <p className="mb-1 text-black">{product.owner?.name}</p>
          <p className="mb-1 text-black">{product.owner?.email}</p>
          <p className="mb-4 text-black">{product.owner?.phone}</p>
        </div>

        <div className="flex flex-row justify-between msm:flex-col">
          <h2 className="text-xl font-semibold mb-2 inline-block">
            ₹ {product.price}
          </h2>
          <div className="flex flex-row justify-end gap-5 msm:justify-center msm:mt-4">
            <Button
              disabled={isLoading || isDeleting}
              onClick={() => markAsVerified({ productID: product.id })}
            >
              Mark Verified
            </Button>
            <Button
              disabled={isDeleting || isLoading}
              onClick={() => deleteProduct({ productID: product.id })}
              className="bg-red-500 text-white hover:bg-red-600"
            >
              Delete Product
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

ProductCard.displayName = 'ProductCard'

export default React.forwardRef(ProductCard)
