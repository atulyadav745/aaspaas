'use client'

import Link from 'next/link'
import React from 'react'
import { IoLogOutOutline } from 'react-icons/io5'
import { GiTakeMyMoney, GiReceiveMoney } from 'react-icons/gi'
import { GoChecklist } from 'react-icons/go'
import { signOut } from 'next-auth/react'
import { FaUserEdit } from 'react-icons/fa'

interface Props {
  close: () => void
}
const UserAccountBox: React.FC<Props> = ({ close }) => {
  return (
    <div>
      <ul>
        <li className="my-1 py-1" onClick={close}>
          <Link
            href={`/product/new?t=${new Date().getTime()}`}
            className="flex items-center hover:text-palette-primary"
          >
            <GiTakeMyMoney
              style={{
                fontSize: '1.5rem',
                width: '1.8rem',
              }}
            />
            <span className="ml-1 font-normal">Sell Products</span>
          </Link>
        </li>
        <li className="my-1 py-1" onClick={close}>
          <Link
            href={`/product/my?t=${new Date().getTime()}`}
            className="flex items-center hover:text-palette-primary"
          >
            <GoChecklist
              style={{
                fontSize: '1.3rem',
                width: '1.8rem',
              }}
            />
            <span className="ml-1 font-normal">My Products</span>
          </Link>
        </li>
        <li className="my-1 py-1" onClick={close}>
          <Link
            href={`/product/my-bids?t=${new Date().getTime()}`}
            className="flex items-center hover:text-palette-primary"
          >
            <GiReceiveMoney
              style={{
                fontSize: '1.3rem',
                width: '1.8rem',
              }}
            />
            <span className="ml-1 font-normal">My Bids</span>
          </Link>
        </li>
        <li className="my-1 py-1" onClick={close}>
          <Link
            href={`/update-profile?t=${new Date().getTime()}`}
            className="flex items-center hover:text-palette-primary"
          >
            <FaUserEdit
              style={{
                fontSize: '1.2rem',
                width: '1.8rem',
              }}
            />
            <span className="ml-1 font-normal">Update Profile</span>
          </Link>
        </li>
        <li
          className="my-1 py-1"
          onClick={(event) => {
            event.preventDefault()
            close()
            signOut({
              callbackUrl: `/`,
            })
          }}
        >
          <div className="flex cursor-pointer items-center hover:text-palette-primary">
            <IoLogOutOutline
              style={{
                fontSize: '1.5rem',
                width: '1.8rem',
              }}
            />
            <span className="ml-1 font-normal">Logout</span>
          </div>
        </li>
      </ul>
    </div>
  )
}

export default UserAccountBox
