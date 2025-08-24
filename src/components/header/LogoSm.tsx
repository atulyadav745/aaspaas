import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Logo = () => {
  return (
    <Link
      href="/"
      className="block md:flex items-center justify-center w-full flex-grow md:flex-grow-0"
    >
      <Image
        src="/images/aaspaasSm.svg"
        alt="AasPaas-logo"
        width={160}
        height={25}
        className="cursor-pointer md:-mr-3"
      />
    </Link>
  )
}

export default Logo
