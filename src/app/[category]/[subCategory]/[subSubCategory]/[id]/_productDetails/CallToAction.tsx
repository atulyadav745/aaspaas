'use client'

import { usePathname } from 'next/navigation'
import { useLocalStorage } from '@mantine/hooks'
import React, { useState } from 'react'
import { IProduct } from '@/lib/types/products'
import ProductPrice from '@/components/ui/ProductPrice'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/Dialog'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Label } from '@/components/ui/Label'
import { useMutation } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { useCustomToasts } from '@/hooks/use-custom-toasts'
import useAutosizeTextArea from '@/hooks/useAutosizeTextArea'
import { FormProvider, useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { newBidFormData, newBidValidator } from '@/lib/validators/bid'
import { useRouter } from 'next13-progressbar'
import { MdEditDocument } from 'react-icons/md'
import { TbPhoneCall } from 'react-icons/tb'
import { GiTakeMyMoney } from 'react-icons/gi'
import { useSession } from 'next-auth/react'
import { SiWhatsapp } from 'react-icons/si'

const RedButton: React.FC<React.ComponentPropsWithRef<'button'>> = ({
  children,
  ...props
}) => {
  return (
    <button
      className="flex cursor-pointer items-center rounded-lg border-none bg-palette-primary/90 px-3 py-4 text-[12px] text-palette-side shadow-lg transition-colors duration-200 hover:bg-palette-primary/100 sm:text-base lg:px-8"
      {...props}
    >
      {children}
    </button>
  )
}
interface Props {
  product: IProduct
  isOwner: boolean
}
const CallToAction: React.FC<Props> = ({ product, isOwner }) => {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { loginToast } = useCustomToasts()
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const [_, setSignInUrl] = useLocalStorage<string>({
    key: 'redirectURLfromSignIn',
    defaultValue: '/',
  })

  const methods = useForm()
  const {
    handleSubmit,
    register,
    watch,
    control,
    formState: { errors },
  } = useForm<newBidFormData>({
    resolver: zodResolver(newBidValidator),
  })

  const { mutate: makeOffer, isLoading } = useMutation({
    mutationKey: ['makeOffer'],
    mutationFn: async (formData: newBidFormData) => {
      const payload: newBidFormData = formData
      const { data } = await axios.post('/api/product/offer', payload)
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
            description: 'Invalid data',
          })
        }
        if (err.response?.status === 404) {
          toast.error('There was an error. Please try again', {
            description: 'Could not find the product',
          })
          return router.push('/')
        }
        if (err.response?.status === 405) {
          return toast.error('There was an error', {
            description: 'You cannot make an offer on your own product',
          })
        }
        if (err.response?.status === 409) {
          return toast.warning('Bid already exists', {
            description: 'You have already made an offer on this product',
          })
        }
      }

      toast.error('There was an error', {
        description: 'Could not make the offer',
      })
    },
    onSuccess: (data) => {
      toast.success('Offer sent', {
        description: `Your offer for ₹ ${data.amount} has been made`,
      })
      setOpen(false)
    },
  })

  const { value, handleChange, textAreaRef } = useAutosizeTextArea(
    register,
    watch
  )

  const handleClosed = () => {
    setOpen(false)
  }

  const handelSignIn = () => {
    router.push(`/sign-in`)
    setSignInUrl(pathname)
  }

  return (
    <div className="sticky top-10 ml-auto mt-8 flex max-w-[350px] flex-grow flex-col items-center border-2 px-6 py-4 shadow-lg sm:p-4 md:top-36 xl:p-6">
      <div className="flex w-full flex-col">
        <p className="text-lg">Product price</p>
        <ProductPrice price={product.price} isLargeSize={true} />
      </div>
      <br />

      {status === 'unauthenticated' &&
        session === null &&
        !isOwner &&
        product.isPublic && (
          <RedButton onClick={handelSignIn}>
            <TbPhoneCall style={{ fontSize: '1.4rem', margin: '0 0.4rem' }} />
            SignIn To View Details
          </RedButton>
        )}

      {status === 'authenticated' &&
        !isOwner &&
        product.isPublic &&
        product.owner && (
          <Dialog>
            <DialogTrigger asChild>
              <RedButton>
                <TbPhoneCall
                  style={{ fontSize: '1.4rem', margin: '0 0.4rem' }}
                />
                Contact the Seller
              </RedButton>
            </DialogTrigger>
            <DialogContent className="bg-gray-100 text-black sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Owner Contact Details</DialogTitle>
                <DialogDescription>
                  Please don&apos;t misuse the contact details.
                </DialogDescription>
              </DialogHeader>
              <div className="flex items-center space-x-2">
                <div className="grid flex-1 gap-2">
                  <p>Name: {product.owner.name}</p>
                  <p>
                    Email:{' '}
                    <a
                      href={`mailto:${product.owner.email}`}
                      className="cursor hover:underline"
                    >
                      {product.owner.email}
                    </a>
                  </p>
                  <p className="flex gap-2">
                    Phone:{' '}
                    <a
                      href={`tel:${product.owner.phone}`}
                      className="cursor hover:underline"
                    >
                      {product.owner.phone}
                    </a>
                    <a
                      href={`https://wa.me/+91${product.owner.phone}`}
                      data-action="share/whatsapp/share"
                      className="transition-colors hover:text-green-600"
                    >
                      <SiWhatsapp style={{ fontSize: '1.2rem' }} />
                    </a>
                  </p>
                </div>
              </div>
              <DialogFooter className="sm:justify-start">
                <DialogClose asChild>
                  <Button type="button">Close</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}

      {status === 'authenticated' &&
        session?.user?.hostel &&
        session?.user?.roomNumber &&
        session?.user?.phone &&
        session?.user?.year &&
        !isOwner &&
        !product.isPublic && (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <RedButton>
                <GiTakeMyMoney
                  style={{ fontSize: '1.4rem', margin: '0 0.4rem' }}
                />
                Make an Offer
              </RedButton>
            </DialogTrigger>
            <DialogContent className="bg-gray-100 text-black sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Make an Offer</DialogTitle>
                <DialogDescription>
                  How much are you willing to pay for this product?
                </DialogDescription>
              </DialogHeader>
              <FormProvider {...methods}>
                <form
                  onSubmit={handleSubmit((e) =>
                    makeOffer({ ...e, productId: product.id })
                  )}
                >
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="price" className="text-right">
                        Price
                      </Label>
                      <Input
                        type="number"
                        id="price"
                        defaultValue={product.price}
                        className={`col-span-3 ${
                          Object.prototype.hasOwnProperty.call(
                            errors,
                            'price'
                          ) && 'border-red-500'
                        } `}
                        {...register('price')}
                      />
                      {errors?.price && (
                        <p className="text-md px-1 py-2 text-palette-primary">
                          {errors.price.message}
                        </p>
                      )}
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="message" className="text-right">
                        Message
                      </Label>
                      <Controller
                        control={control}
                        name="message"
                        render={({ field }) => (
                          <Textarea
                            {...field}
                            placeholder="Anything you want to say to the seller?"
                            id="message"
                            className={`col-span-3 ${
                              Object.prototype.hasOwnProperty.call(
                                errors,
                                'message'
                              ) && 'border-palette-primary'
                            } `}
                            onChange={(e) => {
                              field.onChange(e.target.value) // Update react-hook-form's state
                              handleChange(e) // Also update your custom hook's state
                            }}
                            ref={textAreaRef}
                            rows={1}
                            value={value}
                          />
                        )}
                      />
                      {errors?.message && (
                        <p className="text-md px-1 py-2 text-palette-primary">
                          {errors.message.message}
                        </p>
                      )}
                    </div>
                    <Input
                      type="hidden"
                      id="productId"
                      defaultValue={product.id}
                      {...register('productId')}
                    />
                  </div>
                  <div className="flex flex-row justify-end gap-3">
                    <Button
                      onClick={handleClosed}
                      type="button"
                      variant="outline"
                    >
                      Close
                    </Button>
                    <Button
                      type="submit"
                      isLoading={isLoading}
                      disabled={isLoading}
                    >
                      Submit
                    </Button>
                  </div>
                </form>
              </FormProvider>
            </DialogContent>
          </Dialog>
        )}

      {status === 'unauthenticated' &&
        session === null &&
        !isOwner &&
        !product.isPublic && (
          <RedButton onClick={handelSignIn}>
            <GiTakeMyMoney
              style={{
                fontSize: '1.4rem',
                margin: '0 0.4rem',
                cursor: 'pointer',
              }}
            />
            SignIn To Make an Offer
          </RedButton>
        )}

      {status === 'authenticated' &&
        session?.user?.hostel &&
        session?.user?.roomNumber &&
        session?.user?.phone &&
        session?.user?.year &&
        isOwner && (
          <RedButton
            onClick={() =>
              router.push(`/product/update?productID=${product.id}`)
            }
          >
            <MdEditDocument
              style={{ fontSize: '1.2rem', margin: '0 0.4rem' }}
            />
            Edit the Product
          </RedButton>
        )}
    </div>
  )
}

export default CallToAction
