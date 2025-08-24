import { IProduct } from '@/lib/types/products'

export type CachedProduct = {
  product: IProduct
  similarProducts: IProduct[]
  isOwner: boolean
  isLoggedIn: boolean
}
