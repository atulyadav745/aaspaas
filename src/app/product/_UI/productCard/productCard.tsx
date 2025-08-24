'use client'
import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'
import Image from 'next/image'
import { RxShare2 } from 'react-icons/rx'
import Link from 'next/link'
import { IProduct } from '@/lib/types/products'
import { useRouter } from 'next13-progressbar'
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/Dialog'
import { useMutation } from '@tanstack/react-query'
import { useQueryClient } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { useCustomToasts } from '@/hooks/use-custom-toasts'
import { toast } from 'sonner'

type ProductCardProps = {
  product: IProduct
  asBid: boolean
  myBids?: boolean
  myBidAmount?: string
  ref?: React.Ref<HTMLDivElement>
}

const ProductCard: React.ForwardRefRenderFunction<
  HTMLDivElement,
  ProductCardProps
> = ({ product, asBid, myBids = false, myBidAmount }, ref) => {
  const router = useRouter()
  const queryClient = useQueryClient()
  const { loginToast } = useCustomToasts()
  const [open, setOpen] = useState<boolean>(false)
  const [canChange, setCanChange] = useState<boolean>(!product.soldDate)
  const [isSold, setIsSold] = useState<boolean>(product.isSold)

  const handleEdit = (id: string) => {
    router.push(`/product/update?productID=${id}`)
  }

  const { mutate: markAsSold, isLoading } = useMutation({
    mutationKey: ['markAsSold'],
    mutationFn: async ({ id, isSold }: { id: string; isSold: boolean }) => {
      const { data } = await axios.put('/api/product/isSold', {
        productId: id,
        isSold: isSold,
      })
      return data
    },
    onError: (err) => {
      setOpen(false)
      // eslint-disable-next-line no-console
      console.log(err)
      if (err instanceof AxiosError) {
        if (err.response?.status === 401) {
          loginToast()
          return router.replace(`/sign-in`)
        }
        if (err.response?.status === 422) {
          return toast.error('There was an error. Please try again', {
            description: 'Invalid product details',
          })
        }
        if (err.response?.status === 404) {
          return toast.error('There was an error. Please try again', {
            description: 'Could not find the product',
          })
        }
        if (err.response?.status === 406) {
          return toast.error('There was an error. Please try again later', {
            description: 'Cannot change status before 3 days',
          })
        }
      }
      return toast.error('There was an error. Please try again', {
        description: 'Could mark the product as sold Out',
      })
    },
    onSuccess: ({ product }) => {
      setIsSold(product.isSold)
      setCanChange(!product.isSold)
      setOpen(false)
      toast.success(`${product.title} Updated Successfully`)
      queryClient.invalidateQueries(['product', product.id])
      queryClient.invalidateQueries(['myProducts', 'sold'])
      queryClient.invalidateQueries(['myProducts', 'listed'])
    },
  })

  const handleViewBids = (id: string) => {
    router.push(`/product/bids?productID=${id}`)
  }

  useEffect(() => {
    if (product.soldDate) {
      const soldDate = new Date(product.soldDate).getTime()
      const currentDate = new Date().getTime()
      const diffTime = Math.abs(currentDate - soldDate)
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      setCanChange(diffDays >= 3)
    }
  }, [product.soldDate])

  return (
    <div
      ref={ref}
      className={`mb-4 flex gap-10 rounded-lg border bg-gray-50 p-6 shadow-xl msm:flex-col ${
        isSold ? 'bg-gray-200' : ''
      } ${!canChange ? 'opacity-80' : ''} ${
        !product.isVerified ? 'border-2 border-red-500 !bg-gray-200' : ''
      }`}
    >
      <Link
        href={`/${product.category}/${product.subCategory}/${product.subSubCategory}/${product.id}`}
        className="group relative flex justify-center"
      >
        <Image
          width={200}
          height={200}
          src={product.images[0].url}
          alt={product.title}
          className="w-auto transform-gpu rounded-lg object-cover duration-[150ms] ease-in group-hover:opacity-40"
        />
        <div className="absolute bottom-0 left-0 right-0 top-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100 msm:hidden">
          <div className="p-4 text-center">
            <RxShare2
              style={{
                fontSize: '1.5rem',
              }}
            />
          </div>
        </div>
      </Link>
      <div className="flex w-full flex-col justify-evenly">
        <div className="flex flex-row justify-between">
          <h2 className="mb-2 inline text-xl font-semibold">{product.title}</h2>
          {!product.isPublic &&
            !asBid &&
            !product.isSold &&
            product.isVerified && (
              <Button
                variant="link"
                onClick={() => handleViewBids(product.id)}
                className="text-md font-semibold"
              >
                View bids
              </Button>
            )}
        </div>
        <hr className="h-2 border-t-2" />
        <p className="mb-4 text-gray-600">{product.description}</p>
        <div className="flex flex-row justify-between msm:flex-col">
          <h2 className="mb-2 inline-block text-xl font-semibold">
            ₹ {product.price}
          </h2>
          {!asBid && product.isVerified && (
            <div className="flex flex-row justify-end gap-5 msm:mt-4 msm:justify-center">
              {canChange ? (
                <>
                  <Button
                    disabled={isLoading || !canChange}
                    variant="outline"
                    onClick={() => handleEdit(product.id)}
                  >
                    Edit
                  </Button>
                  <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                      <Button disabled={isLoading || !canChange}>
                        {!isSold ? 'Mark as Sold' : 'Mark as Available'}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-gray-100 text-black sm:max-w-md">
                      {!isSold ? (
                        <DialogHeader>
                          <DialogTitle>
                            You want to mark this product as Sold Out ?
                          </DialogTitle>
                          <DialogDescription>
                            Are your sure as you can&apos;t mark it as available
                            till 3 days
                          </DialogDescription>
                        </DialogHeader>
                      ) : (
                        <DialogHeader>
                          <DialogTitle>
                            You want to mark this product as Availabe?
                          </DialogTitle>
                          <DialogDescription>
                            Are your sure as it will be shown to eveyone
                          </DialogDescription>
                        </DialogHeader>
                      )}
                      <DialogFooter className="sm:justify-start">
                        <DialogClose asChild>
                          <Button type="button" variant="outline">
                            No
                          </Button>
                        </DialogClose>
                        <Button
                          type="button"
                          isLoading={isLoading}
                          disabled={isLoading}
                          onClick={() =>
                            markAsSold({
                              id: product.id,
                              isSold: product.isSold,
                            })
                          }
                        >
                          Yes
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </>
              ) : (
                <Button
                  variant="outline"
                  disabled={true}
                  className="text-palette-primary"
                >
                  Can&apos;t change status till
                  <br />3 days of marking as sold out
                </Button>
              )}
            </div>
          )}

          {!product.isVerified && (
            <div className="flex flex-row justify-end gap-5 msm:mt-4 msm:justify-center">
              <Button
                variant="outline"
                disabled={true}
                className="text-palette-primary"
              >
                Product is under review
              </Button>
              <Button
                disabled={isLoading}
                onClick={() => handleEdit(product.id)}
              >
                Edit
              </Button>
            </div>
          )}

          {myBids && myBidAmount && (
            <h3 className="text-lg font-medium text-black">
              Your Bids ₹ {myBidAmount}{' '}
            </h3>
          )}
        </div>
      </div>
    </div>
  )
}

ProductCard.displayName = 'ProductCard'

export default React.forwardRef(ProductCard)
