import React from 'react'
import { FaUserAltSlash } from 'react-icons/fa'
import Link from 'next/link'

const LoginBtn = () => {
  return (
    <Link href={'/sign-in'} aria-label="User actions">
      <div className="hidden md:flex items-center rounded-lg  py-1 px-2 mr-3 border-[1px] border-gray-200 dark:border-gray-200/40 shadow-sm ">
        <FaUserAltSlash style={{ fontSize: '1.6rem' }} />
        <p className="ml-2 text-sm">
          {'Login'} | {'Sign Up'}
        </p>
      </div>
      <div className="md:hidden mr-3 ml-1">
        <FaUserAltSlash style={{ fontSize: '1.6rem' }} />
      </div>
    </Link>
  )
}

export default LoginBtn
