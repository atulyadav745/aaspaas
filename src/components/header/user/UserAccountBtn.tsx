'use client'

import { CSSProperties, useState } from 'react'
import { HiChevronDown, HiChevronUp } from 'react-icons/hi'
import { FaUserCheck } from 'react-icons/fa'
import UserAccountBox from './UserAccountBox'
import { useAnimatedMount } from '@/hooks/useAnimatedMount'

const UserAccountBtn = () => {
  const [isUserBoxOpen, setIsUserBoxOpen] = useState(false)

  const mountedStyle: CSSProperties = {
    opacity: 1,
    transition: `all 300ms ease-out`,
  }
  const unmountedStyle: CSSProperties = {
    opacity: 0,
    transition: `all 300ms ease-in`,
  }
  const { showComponent, style } = useAnimatedMount(
    isUserBoxOpen,
    300,
    mountedStyle,
    unmountedStyle
  )

  function open() {
    setIsUserBoxOpen(true)
  }

  function close() {
    setIsUserBoxOpen(false)
  }

  function onIconClickHandler() {
    setIsUserBoxOpen((prev) => !prev)
  }

  return (
    <div
      className="relative mr-2 z-[100]"
      onMouseOver={() => open()}
      onMouseOut={() => close()}
    >
      <div
        className="flex items-center p-2 pr-0 cursor-pointer"
        onClick={() => onIconClickHandler()}
      >
        <FaUserCheck style={{ fontSize: '1.7rem' }} />
        {!isUserBoxOpen ? <HiChevronDown /> : <HiChevronUp />}
      </div>
      {showComponent && (
        <div
          className="z-[100] absolute top-full right-0 w-[12rem] p-4 bg-palette-card rounded-lg shadow-lg"
          style={style}
        >
          <UserAccountBox close={close} />
        </div>
      )}
    </div>
  )
}

export default UserAccountBtn
