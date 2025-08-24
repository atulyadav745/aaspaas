import React, { CSSProperties } from 'react'
import { IoClose } from 'react-icons/io5'
import SideNavContent from './SideNavContent'
import Logo from '../../Logo'
import { useAnimatedMount } from '@/hooks/useAnimatedMount'
import { ISideNavBarRootState } from '@/lib/types/sidebar'
import { useDispatch, useSelector } from 'react-redux'
import { sideNavBarActions } from '@/store/sideNavBar-slice'

const SideNav = () => {
  const dispatch = useDispatch()

  const isNavbarOpen = useSelector(
    (state: ISideNavBarRootState) => state.sideNavBar.isNavbarOpen
  )
  const mountedStyle: CSSProperties = {
    transform: 'translateX(0px)',
    transition: `transform 300ms ease-in-out`,
  }
  const unmountedStyle: CSSProperties = {
    transform: 'translateX(-100%)',
    transition: `transform 300ms ease-in-out`,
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

  return (
    <>
      {showComponent && (
        <div
          className="max-w-[380px] w-[90%] h-screen fixed top-0 shadow-md z-[1000] bg-palette-card origin-left overflow-y-auto left-0"
          style={style}
        >
          <div
            className="absolute top-3 left-0 ml-[85%] text-4xl cursor-pointer"
            onClick={closeNav}
          >
            <IoClose />
          </div>
          <div className="pt-5 pb-3 pl-4" onClick={closeNav}>
            <Logo />
          </div>
          <hr />
          <SideNavContent />
        </div>
      )}
    </>
  )
}

SideNav.displayName = 'SideNav'

export default SideNav
