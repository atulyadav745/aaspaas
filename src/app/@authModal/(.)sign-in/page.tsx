import CloseModal from '@/components/CloseModal'
import { Icons } from '@/components/Icons'
import UserAuthForm from '@/components/UserAuthForm'
import Link from 'next/link'
import { FC } from 'react'

const page: FC = () => {
  return (
    <div className="fixed inset-0 bg-zinc-900/20 z-[1000]">
      <div className="container flex items-center h-full max-w-lg mx-auto">
        <div className="relative bg-white w-full h-fit py-20 px-2 rounded-lg">
          <div className="absolute top-4 right-4">
            <CloseModal />
          </div>

          <div className="container mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px]">
            <div className="flex flex-col space-y-2 text-center">
              <Icons.logo className="mx-auto h-14 w-14 my-[-0.5rem]" />
              <h1 className="text-2xl font-semibold tracking-tight">
                Welcome to AasPaas
              </h1>
              <p className="text-sm max-w-xs mx-auto">
                By proceeding, you agree to our <br />
                <Link href="/" className="underline">
                  User Agreement
                </Link>{' '}
                and{' '}
                <Link href="/" className="underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <p className="max-w-xs mx-auto font-semibold text-lg text-palette-primary">
                Use Your College ID to Sign Up
              </p>
            </div>
            <UserAuthForm />
          </div>
        </div>
      </div>
    </div>
  )
}

export default page
