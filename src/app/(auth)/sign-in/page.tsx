import { Icons } from '@/components/Icons'
import UserAuthForm from '@/components/UserAuthForm'
import { buttonVariants } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { FaChevronLeft } from 'react-icons/fa'
import Link from 'next/link'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
const SignInClient = dynamic(() => import('../_UI/SignInClient'))

export const metadata: Metadata = {
  title: 'Sign-In',
}

const Page = () => {
  return (
    <div className="mt-20">
      <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center gap-12">
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: 'ghost' }),
            '-mt-20 self-start'
          )}
        >
          <FaChevronLeft className="mr-2 h-4 w-4" />
          Home
        </Link>
        <div className="container mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px]">
          <div className="flex flex-col space-y-2 text-center">
            <Icons.logo className="mx-auto my-[-0.5rem] h-14 w-14" />
            <h1 className="text-2xl font-semibold tracking-tight">
              Welcome to AasPaas
            </h1>
            <p className="mx-auto max-w-xs text-sm">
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
            <p className="mx-auto max-w-xs text-lg font-semibold text-palette-primary">
              Use Your College ID to Sign Up
            </p>
          </div>
          <UserAuthForm />
        </div>
        <SignInClient />
      </div>
    </div>
  )
}

export default Page
