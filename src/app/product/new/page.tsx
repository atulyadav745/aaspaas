'use client'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/Card'
import { Label } from '@/components/ui/Label'
import { toast } from 'sonner'
import { useCustomToasts } from '@/hooks/use-custom-toasts'
import useAutosizeTextArea from '@/hooks/useAutosizeTextArea'
import { useMutation } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { useRouter } from 'next13-progressbar'
import { useState } from 'react'
import { Dropdown } from '../_UI/dropDown'
import { Checkbox } from '@/components/ui/Checkbox'
import IsPublicDialog from '../_UI/IsPublicDialog'
import UploadImage from '../_UI/UploadImage'
import Overlay from '@/components/Overlay'
import { FormProvider, useForm, Controller } from 'react-hook-form'
import {
  newProductValidator,
  newProductFormData,
} from '@/lib/validators/newProduct'
import { zodResolver } from '@hookform/resolvers/zod'

const Page = () => {
  const router = useRouter()
  const [isPublic, setIsPublic] = useState<boolean>(true)
  const { loginToast } = useCustomToasts()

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
  })

  const { value, handleChange, textAreaRef } = useAutosizeTextArea(
    register,
    watch
  )

  const { mutate: createProduct, isLoading } = useMutation({
    mutationKey: ['createProduct'],
    mutationFn: async (inputData: newProductFormData) => {
      const { data } = await axios.post('/api/product/new', inputData)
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
          return router.replace(`/`)
        }
      }

      toast.error('There was an error', {
        description: 'Could not create your product',
      })
      return router.replace(`/`)
    },
    onSuccess: (product) => {
      toast.success(`Thanks for creating ${product.title}`, {
        description: 'Your product will be verified soon.',
      })
      return router.replace('/')
    },
  })

  return (
    <div className="relative min-h-screen">
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit((e) => {
            createProduct(e)
          })}
        >
          <Card className="mx-auto h-full max-w-3xl items-center bg-white">
            <CardHeader className="space-y-1">
              <CardTitle className="text-center text-4xl font-bold">
                Add New Product
              </CardTitle>
              <CardDescription className="text-center">
                Fill out the form below to add a new product
              </CardDescription>
              <hr className="h-1 bg-palette-primary" />
            </CardHeader>
            <CardContent className="grid space-y-6">
              {/* Title */}
              <div>
                <Label htmlFor="title" className="text-lg font-medium">
                  Title
                </Label>
                <Input
                  id="title"
                  className={`pl-6 ${
                    Object.prototype.hasOwnProperty.call(errors, 'title') &&
                    'border-red-500'
                  } `}
                  {...register('title')}
                />
                {errors?.title && (
                  <p className="text-md text-paletter-primary px-1 py-2">
                    {errors.title.message}
                  </p>
                )}
              </div>
              {/* Description */}
              <div>
                <Label htmlFor="description" className="text-lg font-medium">
                  Description
                </Label>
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
                <Label htmlFor="price" className="text-lg font-medium">
                  Price
                </Label>
                <Input
                  type="number"
                  id="price"
                  className={`pl-6 ${
                    Object.prototype.hasOwnProperty.call(errors, 'price') &&
                    'border-red-500'
                  } `}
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
                <Label htmlFor="category" className="pr-3 text-lg font-medium">
                  Category :
                </Label>
                <Dropdown
                  setValue={setValue}
                  errors={errors}
                  register={register}
                  clearErrors={clearErrors}
                />
                {errors?.category && (
                  <p className="text-md px-1 py-2 text-red-600">
                    {errors.category.message}
                  </p>
                )}
              </div>
              {/* Images */}
              <div>
                <Label htmlFor="images" className="pr-3 text-lg font-medium">
                  Images :
                </Label>
                <span>(Minimum 2 is Needed)</span>
                <UploadImage
                  setValue={setValue}
                  errors={errors}
                  register={register}
                  clearErrors={clearErrors}
                  existingImage={[]}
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
                  checked={isPublic}
                  id="public"
                  className={`border-2 border-gray-500 ${
                    Object.prototype.hasOwnProperty.call(errors, 'isPublic') &&
                    'border-red-500'
                  }`}
                  onCheckedChange={(checked: boolean) => {
                    setIsPublic(checked)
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
                  Your Product Will be Verified, Before Listing it Publicly
                </p>
              </div>
              <div className="!mt-0 flex justify-center space-x-2">
                <p className="text-lg font-semibold text-palette-primary">
                  ‼️ Wrong or Fake Products will be Removed Immediately ‼️
                </p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-4">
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
              <Button type="submit" isLoading={isLoading} disabled={isLoading}>
                Create Product
              </Button>
            </CardFooter>
            {isLoading && <Overlay />}
          </Card>
        </form>
      </FormProvider>
    </div>
  )
}

export default Page
