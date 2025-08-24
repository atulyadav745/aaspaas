'use client'
import React from 'react'
import { Button } from '@/components/ui/Button'
import { IBid } from '@/lib/types/bid'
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

type ProductCardProps = {
  bid: IBid
  ref?: React.Ref<HTMLDivElement>
}

const BidCard: React.ForwardRefRenderFunction<
  HTMLDivElement,
  ProductCardProps
> = ({ bid }, ref) => {
  return (
    <div
      ref={ref}
      key={bid.id}
      className="bg-gray-50 p-6 rounded-lg shadow-xl mb-4 flex  flex-col justify-evenly w-full"
    >
      <span className="text-lg font-semibold">{bid.bidder.name}</span>
      <hr className="h-2 border-t-2" />
      <p className="text-gray-600 mb-4">{bid.message}</p>
      <div className="flex flex-row justify-between">
        <span>
          Requesting at:{' '}
          <span className="text-xl font-semibold">₹ {bid.amount}</span>
        </span>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Contact Details</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md bg-gray-100 text-black">
            <DialogHeader>
              <DialogTitle>Bidders Contact Details</DialogTitle>
              <DialogDescription>
                Please don&apos;t misuse the contact details.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center space-x-2">
              <div className="grid flex-1 gap-2">
                <p>Name: {bid.bidder.name}</p>
                <p>
                  Email:{' '}
                  <a href={`mailto:${bid.bidder.email}`}>{bid.bidder.email}</a>
                </p>
                <p>
                  Phone:{' '}
                  <a
                    href={`tel:${bid.bidder.phone}`}
                    className="cursor hover:underline"
                  >
                    {bid.bidder.phone}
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
      </div>
    </div>
  )
}

BidCard.displayName = 'BidCard'

export default React.forwardRef(BidCard)
