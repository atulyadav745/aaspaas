'use client'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import Overlay from '@/components/Overlay'
import { toast } from 'sonner'
import { useCustomToasts } from '@/hooks/use-custom-toasts'
import { useMutation } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { useRouter } from 'next13-progressbar'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSession } from 'next-auth/react'
import { SignupFormData, SignUpValidator } from '@/lib/validators/signup'
import {
  HostelInput,
  GenderInput,
  BranchInput,
  YearInput,
} from '../_UI/dropDownInput'

const Page = () => {
  const { update } = useSession()
  const router = useRouter()
  const { loginToast } = useCustomToasts()

  const methods = useForm()
  const {
    handleSubmit,
    register,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(SignUpValidator),
  })

  const { mutate: registerUser, isLoading } = useMutation({
    mutationKey: ['registerUser'],
    mutationFn: async (formData: SignupFormData) => {
      const payload: SignupFormData = formData
      const { data } = await axios.put('/api/auth/register', payload)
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
        if (err.response?.status === 409) {
          toast.warning('User already registered', {
            description: 'Please continue',
          })
          return router.replace(`/`)
        }
        if (err.response?.status === 404) {
          loginToast()
          return router.replace(`/sign-in`)
        }
        if (err.response?.status === 422) {
          return toast.error('There was an error. Please try again', {
            description: err.message,
          })
        }
      }

      toast.error('There was an error', {
        description: 'Could not register user',
      })
      return router.replace(`/sign-in`)
    },
    onSuccess: ({ user }) => {
      toast.success('Thanks for Registering', {
        description: 'Continue your journey with us',
      })
      update({
        ...user,
        phone: user.phone,
        hostel: user.hostel,
        roomNumber: user.roomNumber,
        gender: user.gender,
        branch: user.branch,
        year: user.year,
      })
      return router.replace(`/`)
    },
  })

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit((e) => registerUser(e))}>
        <div className="container flex items-center h-full max-w-3xl mx-auto">
          <div className="relative bg-white w-full h-fit p-4 rounded-lg space-y-6">
            {isLoading && <Overlay />}
            <div className="flex justify-between items-center">
              <h1 className="text-xl font-semibold">User Register</h1>
            </div>
            <hr className="bg-red-500 h-px" />
            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className="text-lg font-medium">
                Phone Number
              </label>
              <Input
                type="number"
                id="phone"
                className={`pl-6 ${
                  Object.prototype.hasOwnProperty.call(errors, 'phone') &&
                  'border-red-500'
                } `}
                {...register('phone')}
              />
              {errors?.phone && (
                <p className="px-1 py-2 text-md text-red-600">
                  {errors.phone.message}
                </p>
              )}
            </div>
            {/* Hostel */}
            <HostelInput
              setValue={setValue}
              errors={errors}
              register={register}
              clearErrors={clearErrors}
            />
            {/* Room Number */}
            <div>
              <label htmlFor="RoomNumber" className="text-lg font-medium">
                Room Number
              </label>
              <Input
                type="number"
                id="RoomNumber"
                className={`pl-6 ${
                  Object.prototype.hasOwnProperty.call(errors, 'roomNumber') &&
                  'border-red-500'
                } `}
                {...register('roomNumber')}
              />
              {errors?.roomNumber && (
                <p className="px-1 py-2 text-md text-red-600">
                  {errors.roomNumber.message}
                </p>
              )}
            </div>
            {/* Gender */}
            <GenderInput
              setValue={setValue}
              errors={errors}
              register={register}
              clearErrors={clearErrors}
            />
            {/* Branch */}
            <BranchInput
              setValue={setValue}
              errors={errors}
              register={register}
              clearErrors={clearErrors}
            />
            {/* Year */}
            <YearInput
              setValue={setValue}
              errors={errors}
              register={register}
              clearErrors={clearErrors}
            />
            {/* Buttons */}
            <div className="flex justify-end gap-4">
              <Button type="submit" isLoading={isLoading} disabled={isLoading}>
                Register
              </Button>
            </div>
          </div>
        </div>
      </form>
    </FormProvider>
  )
}

export default Page
