import { Branch, Gender, Hostel, Year } from '@prisma/client'

export interface IUser {
  id: string
  name: string
  email: string
  emailVerified: Date | null
  image: string
  phone: string | null
  hostel: Hostel | null
  roomNumber: number | null
  gender: Gender | null
  branch: Branch | null
  year: Year | null
}

export interface IUserInfo {
  userInformation: IUser | null
}

//RootState interface=> used for state type in useSelector hook

export interface IUserInfoRootState {
  userInfo: IUserInfo
}
