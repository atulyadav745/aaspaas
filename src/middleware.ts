import { getToken } from 'next-auth/jwt'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
export { default } from 'next-auth/middleware'

export async function middleware(req: NextRequest) {
  const token = await getToken({ req })

  if (!token) {
    return NextResponse.redirect(
      new URL(`/sign-in?t=${new Date().getTime()}`, req.nextUrl)
    )
  } else if (
    !token.phone ||
    !token.hostel ||
    !token.roomNumber ||
    !token.gender ||
    !token.branch ||
    !token.year
  ) {
    return NextResponse.redirect(
      new URL(`/register?t=${new Date().getTime()}`, req.nextUrl)
    )
  }
}

export const config = {
  matcher: [
    '/product/bids',
    '/product/favourite',
    '/product/my',
    '/product/my-bids',
    '/product/new',
    '/product/update',
  ],
}
