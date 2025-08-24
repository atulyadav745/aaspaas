'use client'

// TODO: {For Future Me} Remove code into componets to make it reusable and clean

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { toast } from 'sonner'
import { useCustomToasts } from '@/hooks/use-custom-toasts'
import useAutosizeTextArea from '@/hooks/useAutosizeTextArea'
import { useMutation, useQuery } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { Dropdown } from '../_UI/dropDown'
import { Checkbox } from '@/components/ui/Checkbox'
import UploadImage from '../_UI/UploadImage'
import IsPublicDialog from '../_UI/IsPublicDialog'
import Overlay from '@/components/Overlay'
import { FormProvider, useForm, Controller } from 'react-hook-form'
import {
  newProductValidator,
  newProductFormData,
} from '@/lib/validators/newProduct'
import { zodResolver } from '@hookform/resolvers/zod'

const Page = () => {
  const productID = useSearchParams().get('productID')
  const router = useRouter()
  const { loginToast } = useCustomToasts()

  const { isFetching, data, isError } = useQuery({
    queryKey: ['updateProduct', productID],
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/product/detail?productID=${productID}`
      )
      return data
    },
    cacheTime: 0,
    staleTime: Infinity, // Add this line to prevent re-fetching
    onError: (err) => {
      // eslint-disable-next-line no-console
      console.log(err)
      if (err instanceof AxiosError) {
        if (err.response?.status === 401) {
          loginToast()
          return router.replace(`/sign-in`)
        }
        if (err.response?.status === 400) {
          toast.error('Could not get the product', {
            description: 'Missing productID',
          })
          return router.replace(`/product/my`)
        }
        if (err.response?.status === 404) {
          toast.error('Could not get the product details', {
            description: 'Invalid productID',
          })
          return router.replace(`/product/my`)
        }
      }

      toast.error('There was an error', {
        description: 'Could not get the products details',
      })
      return router.replace(`/product/my`)
    },
  })

  useEffect(() => {
    if (!productID) {
      router.replace(`/`)
      setTimeout(() => {
        toast.warning('Could not get the products details', {
          description: 'Missing productID',
        })
      }, 100)
    }
  }, [productID, router])

  const methods = useForm()
  const {
    handleSubmit,
    register,
    setValue,
    clearErrors,
    watch,
    control,
    formState: { errors },
  } = useForm<newProductFormData>({
    resolver: zodResolver(newProductValidator),
    defaultValues: {
      title: data?.title,
      description: data?.description,
      price: data?.price.toString(),
      category: data?.category,
      subCategory: data?.subCategory,
      subSubCategory: data?.subSubCategory,
      isPublic: data?.isPublic,
    },
  })

  const isPublic = watch('isPublic')

  const { mutate: updateProduct, isLoading } = useMutation({
    mutationKey: ['updateProduct'],
    mutationFn: async (inputData: newProductFormData) => {
      // Include productID in the inputData object
      const updatedInputData = { ...inputData, productID }
      const { data } = await axios.post('/api/product/update', updatedInputData)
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
        if (err.response?.status === 503) {
          toast.error('Something went wrong', {
            description: err.message,
          })
          return router.replace(`/product/my`)
        }
      }

      toast.error('There was an error', {
        description: 'Could not update your product',
      })
      return router.replace(`/product/my`)
    },
    onSuccess: ({ product }) => {
      toast.success(`Thanks for Updating ${product.title}`, {
        description: 'Your product will be verified Soon',
      })
      return router.replace('/')
    },
  })

  const { value, handleChange, textAreaRef } = useAutosizeTextArea(
    register,
    watch
  )

  return (
    <>
      {!isFetching && !isError && data && (
        <FormProvider {...methods}>
          <form
            name="update-product-form"
            id="update-product-form"
            onSubmit={handleSubmit((e) => {
              updateProduct(e)
            })}
          >
            <div className="container mx-auto flex h-full max-w-3xl items-center">
              <div className="relative h-fit w-full space-y-6 rounded-lg bg-white p-4">
                {isLoading && <Overlay />}
                <div className="flex items-center justify-between">
                  <h1 className="text-xl font-semibold">Update the Product</h1>
                </div>
                <hr className="h-px bg-red-500" />
                {/* Title */}
                <div>
                  <label htmlFor="title" className="text-lg font-medium">
                    Title
                  </label>
                  <Input
                    id="title"
                    className={`pl-6 ${
                      Object.prototype.hasOwnProperty.call(errors, 'title') &&
                      'border-red-500'
                    } `}
                    defaultValue={data.title}
                    {...register('title')}
                  />
                  {errors?.title && (
                    <p className="text-md px-1 py-2 text-red-600">
                      {errors.title.message}
                    </p>
                  )}
                </div>
                {/* Description */}
                <div>
                  <label htmlFor="description" className="text-lg font-medium">
                    Description
                  </label>
                  <Controller
                    control={control}
                    name="description"
                    render={({ field }) => (
                      <Textarea
                        {...field}
                        id="description"
                        className={`pl-6 ${
                          Object.prototype.hasOwnProperty.call(
                            errors,
                            'description'
                          ) && 'border-palette-primary'
                        } `}
                        defaultValue={data.description}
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

                  {errors?.description && (
                    <p className="text-md px-1 py-2 text-palette-primary">
                      {errors.description.message}
                    </p>
                  )}
                </div>
                {/* Price */}
                <div>
                  <label htmlFor="price" className="text-lg font-medium">
                    Price
                  </label>
                  <Input
                    type="number"
                    id="price"
                    className={`pl-6 ${
                      Object.prototype.hasOwnProperty.call(errors, 'price') &&
                      'border-red-500'
                    } `}
                    defaultValue={data.price}
                    {...register('price')}
                  />
                  {errors?.price && (
                    <p className="text-md px-1 py-2 text-red-600">
                      {errors.price.message}
                    </p>
                  )}
                </div>
                {/* category */}
                <div>
                  <label
                    htmlFor="category"
                    className="pr-3 text-lg font-medium"
                  >
                    Category :
                  </label>
                  <Dropdown
                    setValue={setValue}
                    errors={errors}
                    register={register}
                    clearErrors={clearErrors}
                    preSelect={[
                      data.category,
                      data.subCategory,
                      data.subSubCategory,
                    ]}
                  />
                  {errors?.category && (
                    <p className="text-md px-1 py-2 text-red-600">
                      {errors.category.message}
                    </p>
                  )}
                </div>
                {/* Images */}
                <div>
                  <label htmlFor="images" className="pr-3 text-lg font-medium">
                    Images :
                  </label>
                  <span>(Minimum 2 is Needed)</span>
                  <UploadImage
                    setValue={setValue}
                    errors={errors}
                    register={register}
                    clearErrors={clearErrors}
                    existingImage={data.images}
                  />
                  {errors?.images && (
                    <p className="text-md px-1 py-2 text-red-600">
                      {errors.images.message}
                    </p>
                  )}
                </div>
                {/* isPublic */}
                <div className="flex items-center space-x-4">
                  <Checkbox
                    defaultChecked={isPublic}
                    id="public"
                    className={`border-2 border-gray-500 ${
                      Object.prototype.hasOwnProperty.call(
                        errors,
                        'isPublic'
                      ) && 'border-red-500'
                    }`}
                    onCheckedChange={(checked: boolean) => {
                      setValue('isPublic', checked)
                      clearErrors('isPublic')
                    }}
                  />
                  {errors?.isPublic && (
                    <p className="text-md px-1 py-2 text-red-600">
                      {errors.isPublic.message}
                    </p>
                  )}
                  <IsPublicDialog />
                </div>
                {/* Notice */}
                <div className="flex justify-center space-x-2">
                  <p className="text-lg font-semibold">Note: </p>
                  <p className="text-lg font-semibold text-palette-primary">
                    Your Product Will be Verified Again, Before Listing it
                    Publicly
                  </p>
                </div>
                <div className="!mt-0 flex justify-center space-x-2">
                  <p className="text-lg font-semibold text-palette-primary">
                    ‼️ Wrong or Fake Products will be Removed Immediately ‼️
                  </p>
                </div>
                {/* Buttons */}
                <div className="flex justify-end gap-4">
                  <Button
                    disabled={isLoading}
                    variant="subtle"
                    onClick={(e) => {
                      e.preventDefault()
                      router.back()
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    form="update-product-form"
                    type="submit"
                    isLoading={isLoading}
                    disabled={isLoading}
                  >
                    Update Product
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </FormProvider>
      )}
    </>
  )
}

export default Page
