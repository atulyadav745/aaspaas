import CardSkeleton from '@/components/ui/card/CardSkeleton'
import Sort from './Sort'
import { useWindowDimensions } from '@/hooks/useWindowDimensions'

const ProductList = () => {
  const { width } = useWindowDimensions()

  let count = 1
  if (width >= 1536) {
    count = 5
  } else if (width >= 768) {
    count = 4
  } else if (width >= 640) {
    count = 3
  } else if (width >= 475) {
    count = 2
  } else {
    count = 1
  }

  return (
    <div>
      <div className="w-full xl:max-w-[2100px] mx-auto">
        <div>
          <Sort selectedBtn={'Relevent'} onChangeSelectedBtn={() => {}} />
          <div className="grid gap-3 md:gap-4 lg:gap-6 xl:gap-8 2xl:gap-10 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 2xl:grid-cols-5">
            <CardSkeleton count={count} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductList
