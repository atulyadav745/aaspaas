'use client'
import { CSSProperties } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { megaMenuActions } from '@/store/megaMenu-slice'
import { GoGrabber } from 'react-icons/go'
import { IMegaMenuRootState } from '@/lib/types/megaMenu'
import { useAnimatedMount } from '@/hooks/useAnimatedMount'
import MenusContainer from './MenusContainer'

const MegaMenu = () => {
  const dispatch = useDispatch()
  function showMegaMenuHandler() {
    dispatch(megaMenuActions.openMegaMenu())
  }
  function closeMegaMenuHandler() {
    dispatch(megaMenuActions.closeMegaMenu())
  }
  const isMegaMenuOpen = useSelector(
    (state: IMegaMenuRootState) => state.megaMenu.isMegaMenuOpen
  )

  function onClickHandler() {
    if (isMegaMenuOpen) {
      dispatch(megaMenuActions.closeMegaMenu())
    } else {
      dispatch(megaMenuActions.openMegaMenu())
    }
  }

  const mountedStyle: CSSProperties = {
    opacity: 1,
    transition: `all 300ms ease-out`,
  }
  const unmountedStyle: CSSProperties = {
    opacity: 0,
    transition: `all 300ms ease-in`,
  }
  const { showComponent, style } = useAnimatedMount(
    isMegaMenuOpen,
    300,
    mountedStyle,
    unmountedStyle
  )

  return (
    <div
      className="flex items-center"
      onMouseOver={showMegaMenuHandler}
      onMouseOut={closeMegaMenuHandler}
      onClick={onClickHandler}
    >
      <div className="flex items-center font-bold cursor-pointer">
        <GoGrabber style={{ fontSize: '2rem' }} />
        <h3 className="ml-1">Category of Goods</h3>
      </div>
      {showComponent && (
        <div
          className="absolute top-full left-0 right-0 bg-palette-card z-[110] shadow-md rounded-br-lg rounded-bl-lg"
          style={style}
        >
          <MenusContainer />
        </div>
      )}
    </div>
  )
}

export default MegaMenu
