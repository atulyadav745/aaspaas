'use client'
import { Button } from '@/components/ui/Button'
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

const IsPublicDialog = () => {
  return (
    <div className="grid gap-0.5 leading-none">
      <label htmlFor="public" className="text-lg font-medium">
        Want to make the Product Public?
      </label>
      <Dialog>
        <DialogTrigger asChild>
          <p className="hover:underline underline-offset-4 text-sm text-muted-foreground cursor-pointer">
            What is this?
          </p>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md bg-gray-100 text-black">
          <DialogHeader>
            <DialogTitle>It means that if :-</DialogTitle>
            <DialogDescription>
              <br />
              {`🔒 `}
              <span className="underline font-medium">
                {`Unchecked (Private)`}
              </span>
              {` : Your details {name, email, phone number} will remain confidential. Buyers can submit price requests privately.`}
              <br />
              <br />
              {`🌐 `}
              <span className="underline font-medium">
                {`Checked (Public)`}
              </span>
              {
                ' : Your details, along with your product, will be publicly visible. This allows potential buyers to see and directly connect with you.'
              }
              <br />
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-start">
            <DialogClose asChild>
              <Button type="button">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default IsPublicDialog
