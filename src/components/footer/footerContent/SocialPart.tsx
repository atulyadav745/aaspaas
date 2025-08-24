'use client'

import React, { useState } from 'react'
import { socialMedia } from '@/mock/footer'
import Link from 'next/link'
import { Input } from '@/components/ui/Input'
import { useMutation } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'

const SocialPart = () => {
  const [email, setEmail] = useState<string>('')
  const { mutate: connect, isLoading } = useMutation({
    mutationKey: ['connect'],
    mutationFn: async () => {
      const { data } = await axios.post('/api/connection', { email })
      return data
    },
    onError: (err) => {
      // eslint-disable-next-line no-console
      console.log(err)
      if (err instanceof AxiosError) {
        if (err.response?.status === 422) {
          return toast.error('Email is Required', {
            description: 'Please enter an email address.',
          })
        }
        if (err.response?.status === 409) {
          return toast.info('Email Already Exists', {
            description: 'Please use a different email',
          })
        }
      }

      toast.error('There was an error', {
        description: 'Please try again later',
      })
    },
    onSuccess: () => {
      setEmail('')
      toast.success('Thanks for connecting!', {
        description: 'You have been added to our mailing list',
      })
    },
  })

  return (
    <div className="mt-4 flex flex-col flex-grow justify-center sm:justify-around sm:flex-row lg:flex-col gap-2">
      <div className="flex flex-row justify-center items-center sm:flex-col lg:flex-row">
        <h2 className="text-md sm:text-lg">Connect With Us!</h2>
        <div className="flex flex-row">
          {socialMedia.map((SocialItem) => {
            return (
              <Link
                href={SocialItem.href}
                key={SocialItem.name}
                className="px-2 opacity-60 hover:opacity-100 transition-opacity duration-300 ease-in-out"
                aria-label={SocialItem.name}
                target="_blank"
                rel="noopener"
              >
                <SocialItem.icon
                  style={{
                    fontSize: '2rem',
                    color: 'inherit',
                  }}
                />
              </Link>
            )
          })}
        </div>
      </div>
      <div className="mt-3">
        <h2 className="text-md sm:text-lg">
          Stay up to date with the latest updates :
        </h2>
        <form
          className="flex items-center flex-wrap xs:flex-nowrap mt-1 pb-2"
          onSubmit={(e) => {
            e.preventDefault()
            connect()
          }}
        >
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className=" w-full py-3 px-4 outline-none rounded-lg sm:rounded-none sm:rounded-tl-lg sm:rounded-bl-lg shadow-md sm:shadow-none focus:shadow-sm"
            type="email"
            placeholder="Please Enter Your Email"
            required={true}
          />
          <Button
            disabled={isLoading}
            className="outline-none py-4 px-4 w-full xs:w-auto mt-2 sm:mt-0 rounded-lg xs:rounded-none md:w-auto bg-palette-primary text-palette-side xs:rounded-tr-lg xs:rounded-br-lg"
            type="submit"
          >
            Register
          </Button>
        </form>
      </div>
    </div>
  )
}

export default SocialPart
