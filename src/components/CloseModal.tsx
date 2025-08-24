'use client'

import { IoClose } from 'react-icons/io5'
import { useRouter } from 'next13-progressbar'
import { FC } from 'react'
import { Button } from './ui/Button'

interface CloseModalProps {}

const CloseModal: FC<CloseModalProps> = ({}) => {
  const router = useRouter()

  return (
    <Button
      variant="subtle"
      className="h-6 w-6 rounded-md p-0"
      onClick={() => router.back()}
    >
      <IoClose aria-label="close modal" className="h-4 w-4" />
    </Button>
  )
}

export default CloseModal
