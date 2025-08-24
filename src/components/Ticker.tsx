'use client'
import { useState } from 'react'
import { ImCross } from 'react-icons/im'

const Ticker = () => {
  const [show, setShow] = useState(true) // State to manage the visibility of the cross icon

  const handleClick = () => {
    setShow(false) // Toggle the visibility of the cross icon
  }

  const text =
    "🔊 Attention Sellers: Remember to mark your sold items as 'Sold' in your 'My Products' section"

  return (
    <div
      className={`my-3 flex overflow-hidden rounded-lg bg-palette-primary py-2 text-sm text-white lg:text-base ${show ? '' : 'hidden'}`}
    >
      <span className="flex-grow px-2">{text}</span>
      <button onClick={handleClick} className="px-3">
        <ImCross className="h-4 w-4 text-white" />
      </button>
    </div>
  )
}

export default Ticker
