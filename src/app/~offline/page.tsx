import type { NextPage } from 'next'
import type { Metadata } from 'next'
import { Icons } from '@/components/Icons'

export const metadata: Metadata = {
  title: 'You are Offline',
}

const Offline: NextPage = () => {
  return (
    <div className="flex flex-col mx-auto items-center gap-6">
      <Icons.offline />
      <h1 className="text-2xl">
        You Are Offline, Please check for internet connection
      </h1>
    </div>
  )
}

export default Offline
