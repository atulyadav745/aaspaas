import React from 'react'
import Link from 'next/link'
import { extraMenu } from '@/mock/menuItems'

const ExtraMenu = () => {
  return (
    <div className="flex items-center border-l-2 border-gray-300 grow ml-2 gap-3">
      {extraMenu.map((menuItem) => {
        return (
          <div
            className="flex items-center text-base/90 mx-2 gap-2 hover:text-palette-primary"
            key={menuItem.title}
          >
            <menuItem.icon style={{ fontSize: '1.3rem' }} />
            <Link href={menuItem.href} className="group">
              <h3 className="ml-1 font-semibold"> {menuItem.title}</h3>
              <div className="bg-palette-primary h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>
            </Link>
          </div>
        )
      })}
    </div>
  )
}

export default ExtraMenu
