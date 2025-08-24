'use client'

import { HiOutlineArrowSmLeft, HiChevronRight } from 'react-icons/hi'
import DropDown from './DropDown'
import { useDispatch, useSelector } from 'react-redux'
import { sideNavBarActions } from '@/store/sideNavBar-slice'
import { ISideNavBarRootState } from '@/lib/types/sidebar'
import Link from 'next/link'
import { IActiveMenuItemRootState } from '@/lib/types/activeMenuItem'
import { useAnimatedMount } from '@/hooks/useAnimatedMount'
import { CSSProperties } from 'react'

const SideNavSide = () => {
  const dispatch = useDispatch()

  const dropDownList = useSelector(
    (state: ISideNavBarRootState) => state.sideNavBar.dropDownList
  )

  const isSidebarOpen = useSelector(
    (state: ISideNavBarRootState) => state.sideNavBar.isSidebarOpen
  )

  const activeMenuItemText = useSelector(
    (state: IActiveMenuItemRootState) => state.activeMenuItem.activeMenuItemText
  )

  const mountedStyle: CSSProperties = {
    opacity: 1,
    transition: `all 300ms ease-out`,
  }
  const unmountedStyle: CSSProperties = {
    opacity: 0,
    transition: `all 300ms ease-in`,
  }
  const { showComponent, style } = useAnimatedMount(
    isSidebarOpen,
    300,
    mountedStyle,
    unmountedStyle
  )

  const closeSidebar = () => {
    document.body.style.overflow = 'auto'
    dispatch(sideNavBarActions.closeSidebar())
  }

  const closeNavbar = () => {
    document.body.style.overflow = 'auto'
    dispatch(sideNavBarActions.closeNavbar())
  }

  return (
    <>
      {dropDownList.length
        ? showComponent && (
            <div
              className="max-w-[380px] w-[90%] h-screen pb-4 fixed top-0 shadow-md z-[1010] bg-palette-card origin-left overflow-auto md:hidden left-0"
              style={style}
            >
              <div
                className="flex items-center pt-4 pb-3 px-6 font-bold text-lg cursor-pointer"
                onClick={closeSidebar}
              >
                <HiOutlineArrowSmLeft style={{ fontSize: '1.5rem' }} />
                <h3 className="ml-2 py-1">Main Menu</h3>
              </div>

              <hr className="mb-6" />

              <div className=" pr-6 pb-6 mb-3 border-b-2 border-slate-400-600">
                <Link
                  href={`/${activeMenuItemText}`}
                  className="flex items-center justify-between"
                >
                  <div className="font-bold ml-6" onClick={closeNavbar}>
                    See All Products
                  </div>
                  <HiChevronRight style={{ fontSize: '1.5rem' }} />
                </Link>
              </div>
              {dropDownList.map((item) => {
                return (
                  <div key={item.name}>
                    <DropDown dropDown={item} />
                  </div>
                )
              })}
            </div>
          )
        : null}
    </>
  )
}

SideNavSide.displayName = 'SideNavSide'
export default SideNavSide
