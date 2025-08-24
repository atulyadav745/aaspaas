"use server";
import { db } from '@/lib/db'
import { getAuthSession } from '@/lib/auth'

type FindOptions = {
  orderBy: {
    updatedAt: 'asc' | 'desc'
  }
  include: {
    images: boolean
    owner: boolean
  }
  take?: number
  skip?: number
  where?: {
    isVerified: false
  }
}

const itemsPerPage = 4 // Set this to the number of items you want per page

export async function GET(req: Request) {
  try {
    const session = await getAuthSession()
    const url = new URL(req.url)
    const page = url.searchParams.get('page')
    if (!session?.user) {
      return new Response('Unauthorized', { status: 401 })
    } else if (session?.user?.email != process.env.NEXT_PUBLIC_ADMIN_EMAIL) {
      return new Response('You are not Admin', { status: 403 })
    }

    let findOptions: FindOptions = {
      orderBy: {
        updatedAt: 'asc',
      },
      include: {
        images: true,
        owner: true,
      },
      where: {
        isVerified: false,
      },
      take: itemsPerPage,
      skip: (parseInt(page || '1') - 1) * itemsPerPage,
    }

    const products = await db.product.findMany(findOptions)
    return new Response(JSON.stringify(products), { status: 200 })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    return new Response('Could not fetch products', { status: 500 })
  }
}

export async function PUT(req: Request) {
  const session = await getAuthSession()
  if (!session?.user) {
    return new Response('Unauthorized', { status: 401 })
  } else if (session?.user?.email != process.env.NEXT_PUBLIC_ADMIN_EMAIL) {
    return new Response('You are not Admin', { status: 403 })
  }

  const url = new URL(req.url)
  const productID = url.searchParams.get('productID')

  if (!productID) return new Response('Missing productID', { status: 400 })

  try {
    const product = await db.product.update({
      where: {
        id: productID,
        isVerified: false,
      },
      data: {
        isVerified: true,
      },
    })

    if (!product) return new Response('Product not found', { status: 404 })

    return new Response(JSON.stringify({ product: product }))
  } catch (error) {
    return new Response(`Unexpected error: ${error}`, { status: 500 })
  }
}
