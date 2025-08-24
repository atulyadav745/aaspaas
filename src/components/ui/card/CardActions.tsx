import { FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { favoriteActions } from '@/store/favorite-slice'
import { RiHeartFill, RiHeartAddLine } from 'react-icons/ri'
import { IProduct } from '@/lib/types/products'
import { IFavoriteRootState } from '@/lib/types/favorite'
import { SiWhatsapp } from 'react-icons/si'
interface Props {
  product: IProduct
}

const CardActions: FC<Props> = ({ product }) => {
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
  const FavoriteIcon = isInFavorite ? RiHeartFill : RiHeartAddLine

  function toggleFavoriteHandler() {
    !isInFavorite
      ? dispatch(favoriteActions.addToFavorite(product))
      : dispatch(favoriteActions.removeFromFavorite(product.slug))
  }

  return (
    <div className="absolute bottom-2 left-0 hidden justify-evenly gap-3 self-center rounded-lg bg-palette-card/20 px-2 py-4 shadow-lg backdrop-blur-[8px] backdrop-filter sm:-left-1 sm:-top-2 sm:bottom-auto sm:flex sm:flex-col sm:rounded-full">
      <div
        className="flex items-center justify-center transition-colors hover:text-rose-600"
        onClick={toggleFavoriteHandler}
      >
        <FavoriteIcon
          style={{
            fontSize: '1.5rem',
            fill: `${isInFavorite ? '#ee384e' : ''}`,
          }}
        />
      </div>
      <div className="flex items-center justify-center transition-colors hover:text-green-600">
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

export default CardActions
