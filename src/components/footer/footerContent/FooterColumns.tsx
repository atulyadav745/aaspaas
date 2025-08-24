import Link from 'next/link'
import React from 'react'
import { footerContent } from '@/mock/footer'
import { Icons } from '@/components/Icons'
import { Dongle } from 'next/font/google'

const dongle = Dongle({
  weight: '700',
  subsets: ['latin'],
})

const FooterColumns = () => {
  return (
    <div className="flex justify-center flex-grow flex-col sm:flex-row md:justify-around gap-3">
      {/* Logo */}
      <div className="flex flex-col items-center justify-center">
        <Icons.logoLg className="w-[70%] sm:w-[85%] lg:w-full" />
        <h2 className={`text-3xl xl:text-4xl ${dongle.className}`}>
          Sab kuch mile, AasPaas!
        </h2>
      </div>
      {/* Content */}
      <div className="flex flex-row justify-center">
        {footerContent.map((item) => {
          return (
            <div
              className="mt-6 md:mt-0 flex flex-col justify-center"
              key={item.title}
            >
              <h2 className="text-md border-l-4 border-palette-primary px-2">
                {item.title}
              </h2>
              <div className="flex flex-col mt-2">
                {item.subtitles.map((subItem) => {
                  return (
                    <Link
                      href={subItem.href}
                      key={subItem.text}
                      className="text-sm text-palette-base/90 px-4 py-2 hover:text-palette-base/100"
                      target={subItem.redirect ? '_blank' : undefined}
                      aria-label={subItem.text}
                      rel="noopener"
                    >
                      {subItem.text}
                    </Link>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default FooterColumns
