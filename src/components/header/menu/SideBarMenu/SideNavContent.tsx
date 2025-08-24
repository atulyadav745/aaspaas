import React from 'react'
import Link from 'next/link'
import { extraMenu } from '@/mock/menuItems'
import { useDispatch } from 'react-redux'
import { sideNavBarActions } from '@/store/sideNavBar-slice'
import { activeMenuItemActions } from '@/store/activeMenuItem-slice'
import { IDropDown } from '@/lib/types/dropDown'
import MenuItems from '../MenuItems'

const SideNavContent = () => {
  const dispatch = useDispatch()
  const openNav = (
    sidebarSideContent: IDropDown[] = [],
    activeItemName: string,
    activeItemIndex: number
  ) => {
    dispatch(sideNavBarActions.setSidebarEntries(sidebarSideContent))
    dispatch(sideNavBarActions.openSidebar())
    dispatch(activeMenuItemActions.setActiveMenuItemText(activeItemName))
    dispatch(activeMenuItemActions.setActiveMenuItemIndex(activeItemIndex))
  }

  const closeNav = () => {
    document.body.style.overflow = 'auto'
    dispatch(sideNavBarActions.closeNavbar())
  }
  return (
    <div className="absolute w-full">
      <div className="flex flex-col mt-3 pt-3 px-5 cursor-pointer">
        {extraMenu.map((menuItem) => {
          return (
            <div
              className="flex items-center py-3 text-palette-mute "
              key={menuItem.title}
              onClick={closeNav}
            >
              <menuItem.icon />
              <Link href={menuItem.href} className="mx-4">
                {menuItem.title}
              </Link>
            </div>
          )
        })}
        <hr className="mt-6 mb-4 border-gray-200" />
      </div>
      <h2 className="font-bold text-lg py-3 px-5">Category of Goods</h2>
      <MenuItems onClick={openNav} />
    </div>
  )
}

export default SideNavContent
