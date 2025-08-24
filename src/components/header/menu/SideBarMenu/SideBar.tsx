'use client'

import { useDispatch, useSelector } from 'react-redux'
import { sideNavBarActions } from '@/store/sideNavBar-slice'
import { RxHamburgerMenu } from 'react-icons/rx'
import { ISideNavBarRootState } from '@/lib/types/sidebar'
import { useAnimatedMount } from '@/hooks/useAnimatedMount'
import { CSSProperties } from 'react'
import SideNav from './SideNav'

const SideBar = () => {
  const dispatch = useDispatch()
  const isNavbarOpen = useSelector(
    (state: ISideNavBarRootState) => state.sideNavBar.isNavbarOpen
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
    isNavbarOpen,
    300,
    mountedStyle,
    unmountedStyle
  )

  const closeNav = () => {
    document.body.style.overflow = 'auto'
    dispatch(sideNavBarActions.closeNavbar())
  }

  const openNavBar = () => {
    document.body.style.overflow = 'hidden'
    dispatch(sideNavBarActions.openNavbar())
  }

  return (
    <div className="md:hidden">
      <RxHamburgerMenu
        style={{ fontSize: '1.4rem', marginTop: '8px', marginRight: '5px' }}
        onClick={openNavBar}
      />
      {showComponent && (
        <>
          <SideNav />
          <div
            className="fixed inset-0 z-[999] bg-black/60"
            style={style}
            onClick={closeNav}
          ></div>
        </>
      )}
    </div>
  )
}

export default SideBar
