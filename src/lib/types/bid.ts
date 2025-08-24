import { IUser } from './user'

export interface IBid {
  id: string
  amount: string
  bidderId: string
  productId: string
  createdAt: string
  message: string
  bidder: IUser
}
