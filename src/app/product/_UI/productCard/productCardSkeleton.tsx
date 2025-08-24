import { FC } from 'react'

interface CardProps {
  count: number
}

const ProductCardSkeleton: FC<CardProps> = ({ count }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex gap-10 border p-6 rounded-lg shadow-xl w-full bg-gray-50 mb-4 msm:flex-col"
        >
          <div className="relative h-52 w-52 flex justify-center items-center bg-gray-400 animate-pulse object-cover  rounded-lg msm:m-auto">
            <svg
              className="w-14 h-14 text-gray-300"
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 20 18"
            >
              <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z" />
            </svg>
          </div>
          <div className="flex flex-col gap-2 flex-grow mt-8 msm:mt-2">
            <div className="h-3 w-auto bg-gray-300 rounded-full mb-3"></div>
            <div className="h-3 w-auto bg-gray-300 rounded-full mb-3"></div>
            <div className="h-3 w-auto bg-gray-300 rounded-full mb-3"></div>
            <div className="h-3 w-auto bg-gray-300 rounded-full"></div>
          </div>
        </div>
      ))}
    </>
  )
}

export default ProductCardSkeleton
