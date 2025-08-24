import { IUser } from './user'
import { IBid } from './bid'

export type TImage = {
  id: string
  public_id: string
  url: string
  productId?: string
  product?: IProduct
}

export interface IProduct {
  id: string
  title: string
  description: string
  price: number
  createdAt: Date
  owner?: IUser
  ownerId?: string
  starRating: number
  slug: string
  category: string
  subCategory: string
  subSubCategory: string
  images: TImage[]
  isPublic: boolean
  isSold: boolean
  soldDate: Date | null
  bid?: IBid[]
  isVerified: boolean
}

export type IProductList = IProduct[] | []
