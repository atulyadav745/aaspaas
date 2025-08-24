import type { User } from 'next-auth'

type UserId = string

declare module 'next-auth/jwt' {
  interface JWT {
    id: UserId
    phone?: string | null
    hostel?: string | null
    roomNumber?: number | null
    gender?: string | null
    year?: string | null
    branch?: string | null
  }
}

declare module 'next-auth' {
  interface Session {
    user: User & {
      id: UserId
      phone?: string | null
      hostel?: string | null
      roomNumber?: number | null
      gender?: string | null
      year?: string | null
      branch?: string | null
    }
  }
}
