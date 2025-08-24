import React from 'react'

interface Props {
  title: string
  children?: React.ReactNode
  full?: boolean
}
const CarouselBox: React.FC<Props> = ({ title, children, full }) => {
  return (
    <div className="mx-auto my-8 flex w-[100%] flex-col rounded-md">
      <div className="flex flex-grow flex-col items-center justify-around rounded-md bg-cover bg-center bg-no-repeat text-sm backdrop-blur-md sm:text-base">
        {full ? (
          <h2 className="mx-auto my-4 text-3xl md:my-6">{title}</h2>
        ) : (
          <h2 className="self-start text-lg font-bold text-palette-base sm:text-xl">
            {title}
          </h2>
        )}
      </div>
      <div className="mt-4 flex flex-grow flex-row rounded-md bg-[#37bccef9] p-1">
        {children}
      </div>
    </div>
  )
}

export default CarouselBox
