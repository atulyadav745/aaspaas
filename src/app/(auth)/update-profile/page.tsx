'use client'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import Overlay from '@/components/Overlay'
import FormSkeleton from '../_UI/FormSkeleton'
import { toast } from 'sonner'
import { useCustomToasts } from '@/hooks/use-custom-toasts'
import { useMutation, useQuery } from '@tanstack/react-query'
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

  const { isFetching, data, isError } = useQuery({
    queryKey: ['getUserDetails'],
    queryFn: async () => {
      const { data } = await axios.get('/api/auth/update')
      return data
    },
    onError: (err) => {
      // eslint-disable-next-line no-console
      console.log(err)
      if (err instanceof AxiosError) {
        // if (err.response?.status === 400) {
        //   toast.warning(`You can't Update the User Details`, {
        //     description: 'Profile was updated less than a week ago',
        //   })
        //   return router.replace(`/`)
        // }
        if (err.response?.status === 401) {
          loginToast()
          return router.replace(`/sign-in`)
        }
        if (err.response?.status === 404) {
          toast.error('Could not get the user details', {
            description: 'Invalid UserID',
          })
          return router.replace(`/`)
        }
      }

      toast.error('There was an error', {
        description: 'Could not get your details',
      })
      return router.replace(`/`)
    },
    // onSuccess: () => {
    //   toast.success('Make Sure to Cross Check your details before submitting', {
    //     description: `You won't be update the details again till 1 week`,
    //   })
    // },
  })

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

  const { mutate: updateUser, isLoading } = useMutation({
    mutationKey: ['updateUser'],
    mutationFn: async (formData: SignupFormData) => {
      const payload: SignupFormData = formData
      const { data } = await axios.put('/api/auth/update', payload)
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
        if (err.response?.status === 404) {
          loginToast()
          return router.replace(`/sign-in`)
        }
        // if (err.response?.status === 400) {
        //   toast.warning(`You can't Update the User Details`, {
        //     description: 'Profile was updated less than a week ago',
        //   })
        //   return router.replace(`/`)
        // }
        if (err.response?.status === 422) {
          return toast.error('There was an error. Please try again', {
            description: 'All Fields are Required',
          })
        }
      }

      toast.error('There was an error', {
        description: 'Could not update user details',
      })
      return router.replace(`/`)
    },
    onSuccess: ({ user }) => {
      toast.success('User Details Updated!', {
        description: 'Your details have been updated Successfully',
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
    <>
      {isFetching && <FormSkeleton />}
      {!isFetching && !isError && data && (
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit((e) => updateUser(e))}>
            <div className="container flex items-center h-full max-w-3xl mx-auto">
              <div className="relative bg-white w-full h-fit p-4 rounded-lg space-y-6">
                {isLoading && <Overlay />}
                <div className="flex justify-between items-center">
                  <h1 className="text-xl font-semibold">Update User Profile</h1>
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
                    defaultValue={parseInt(data.phone)}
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
                  preSelect={data.hostel}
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
                      Object.prototype.hasOwnProperty.call(
                        errors,
                        'roomNumber'
                      ) && 'border-red-500'
                    } `}
                    defaultValue={data.roomNumber}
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
                  preSelect={data.gender}
                />
                {/* Branch */}
                <BranchInput
                  setValue={setValue}
                  errors={errors}
                  register={register}
                  clearErrors={clearErrors}
                  preSelect={data.branch}
                />
                {/* Year */}
                <YearInput
                  setValue={setValue}
                  errors={errors}
                  register={register}
                  clearErrors={clearErrors}
                  preSelect={data.year}
                />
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
                    type="submit"
                    isLoading={isLoading}
                    disabled={isLoading}
                  >
                    Update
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
