import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { favoriteActions } from '@/store/favorite-slice'
import { IProduct } from '@/lib/types/products'
import { IFavoriteRootState } from '@/lib/types/favorite'
import { RiHeartFill, RiHeartAddLine } from 'react-icons/ri'
import { SiWhatsapp } from 'react-icons/si'

interface Props {
  product: IProduct
}
const ProductPageActions: React.FC<Props> = ({ product }) => {
  const dispatch = useDispatch()
  const text = `Hey Check out this product at AasPaas, you would love it 😍
    %0A*${product.title}* %0A %0AView it at : ${encodeURIComponent(
      `https://aaspaasiitbhu.com/${encodeURIComponent(
        product.category
      )}/${encodeURIComponent(product.subCategory)}/${encodeURIComponent(
        product.subSubCategory
      )}/${product.id}`
    )}`
  const favoriteItems = useSelector(
    (state: IFavoriteRootState) => state.favorite.items
  )
  const isInFavorite = favoriteItems.some((item) => item.slug === product.slug)
  let FavoriteIcon = isInFavorite ? RiHeartFill : RiHeartAddLine
  function toggleFavoriteHandler() {
    !isInFavorite
      ? dispatch(favoriteActions.addToFavorite(product))
      : dispatch(favoriteActions.removeFromFavorite(product.slug))
  }
  return (
    <div className="absolute left-0 top-0 z-10 -mt-6 flex flex-col justify-evenly rounded-lg py-4 md:static">
      <div
        className="px-2 py-3 transition-colors hover:text-rose-600 md:px-6"
        onClick={toggleFavoriteHandler}
      >
        <FavoriteIcon
          style={{
            fontSize: '1.5rem',
            fill: `${isInFavorite ? '#ee384e' : ''}`,
          }}
        />
      </div>
      <div className="px-2 py-3 transition-colors hover:text-green-600 md:px-6">
        <a
          href={`whatsapp://send?text=${text}`}
          data-action="share/whatsapp/share"
        >
          <SiWhatsapp style={{ fontSize: '1.2rem' }} />
        </a>
      </div>
    </div>
  )
}

export default ProductPageActions
