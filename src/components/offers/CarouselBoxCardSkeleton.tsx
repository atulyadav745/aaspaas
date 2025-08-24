import { FC } from 'react'

interface CardProps {
  count: number
}

const CarouselBoxCardSkeleton: FC<CardProps> = ({ count }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="m-2 w-full max-w-[500px] items-center justify-between rounded-xl border bg-cyan-100 p-4 shadow-xl"
        >
          <div className="relative mb-4 flex h-32 animate-pulse items-center justify-center bg-gray-400 lg:h-48">
            <svg
              className="h-10 w-10 text-gray-300"
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 20 18"
            >
              <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z" />
            </svg>
          </div>
          <div className="mb-3 h-3 rounded-full bg-gray-400"></div>
          <div className="mb-3 h-3 rounded-full bg-gray-400"></div>
          <div className="mt-6 h-3 w-1/5 rounded-full bg-gray-400"></div>
        </div>
      ))}
    </>
  )
}

export default CarouselBoxCardSkeleton
