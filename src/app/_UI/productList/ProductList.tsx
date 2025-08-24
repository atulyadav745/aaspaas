'use client'

import React, { useEffect, useState } from 'react'
import { IProduct } from '@/lib/types/products'
import SubmenuCategory from './SubmenuCategory'
import Card from '@/components/ui/card/Card'
import Spinner from '@/components/Spinner'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'

import Sort from './Sort'
import {
  sortByCheapest,
  sortByExpensive,
  sortByTimeStamp,
} from '@/utilities/sort'

interface Props {
  productList: IProduct[]
  isFetchingNextPage: boolean
  ref?: React.Ref<HTMLDivElement>
}
const ProductList: React.ForwardRefRenderFunction<HTMLDivElement, Props> = (
  { productList, isFetchingNextPage },
  ref
) => {
  const router = useRouter()
  const pathname = usePathname()
  const sortQuery = useSearchParams().get('sort')
  const [selectedRadioBtn, setSelectedRadioBtn] = useState<string>('Relevent')
  const [sortedProductList, setSortedProductList] = useState<IProduct[]>([])

  useEffect(() => {
    let sorted = [...productList]
    switch (sortQuery) {
      case 'Relevent':
        setSelectedRadioBtn('Relevent')
        break
      case 'Newest':
        sorted.sort(sortByTimeStamp)
        setSelectedRadioBtn('Newest')
        break
      case 'Cheapest':
        sorted.sort(sortByCheapest)
        setSelectedRadioBtn('Cheapest')
        break
      case 'Expensive':
        sorted.sort(sortByExpensive)
        setSelectedRadioBtn('Most Expensive')
        break
      default:
        // If sortQuery doesn't match any option, keep the current sorting
        switch (selectedRadioBtn) {
          case 'Relevent':
            break
          case 'Newest':
            sorted.sort(sortByTimeStamp)
            break
          case 'Cheapest':
            sorted.sort(sortByCheapest)
            break
          case 'Expensive':
            sorted.sort(sortByExpensive)
            break
        }
    }
    setSortedProductList(sorted)
  }, [productList, selectedRadioBtn, sortQuery])

  function onChangeHandler(e: React.ChangeEvent<HTMLInputElement>) {
    const newValue = e.currentTarget.id
    setSelectedRadioBtn(newValue)
    router.replace(pathname + `?sort=` + newValue.toLowerCase())
  }

  return (
    <div>
      <SubmenuCategory category={productList[0].category} />
      <div className="mx-auto w-full xl:max-w-[2100px]">
        {sortedProductList && sortedProductList.length ? (
          <div>
            <Sort
              selectedBtn={selectedRadioBtn}
              onChangeSelectedBtn={onChangeHandler}
            />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:gap-6 xl:gap-8 2xl:grid-cols-5 2xl:gap-10">
              {sortedProductList.map((product: IProduct, i) => {
                if (i === sortedProductList.length - 1) {
                  return <Card product={product} key={product.id} ref={ref} />
                }
                return <Card product={product} key={product.id} />
              })}
            </div>
          </div>
        ) : (
          <p className="mt-8 text-center text-palette-mute">
            There are no products in this category yet! New products will be
            added soon.
          </p>
        )}
      </div>
      {isFetchingNextPage && <Spinner />}
    </div>
  )
}

ProductList.displayName = 'ProductList'

export default React.forwardRef(ProductList)
