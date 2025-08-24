import { db } from '@/lib/db'
import { getAuthSession } from '@/lib/auth'

type FindOptions = {
  orderBy: {
    createdAt: 'asc' | 'desc'
  }
  include: {
    bidder: boolean
  }
  take?: number
  skip?: number
  where?: {
    productId: string
  }
}
const itemsPerPage = 4 // Set this to the number of items you want per page

export async function GET(req: Request) {
  const session = await getAuthSession()
  if (!session?.user) {
    return new Response('Unauthorized', { status: 401 })
  }
  const url = new URL(req.url)
  const productID = url.searchParams.get('productID')
  const page = url.searchParams.get('page')

  if (!productID) return new Response('Missing productID', { status: 400 })

  let findOptions: FindOptions = {
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      bidder: true,
    },
    where: {
      productId: productID,
    },
    take: itemsPerPage,
    skip: (parseInt(page || '1') - 1) * itemsPerPage,
  }

  try {
    const product = await db.product.findUnique({
      where: {
        id: productID,
        isVerified: true,
      },
      include: {
        images: true,
      },
    })

    if (!product) return new Response('Product not found', { status: 404 })

    if (product.ownerId !== session.user.id)
      return new Response('Unauthorized', { status: 401 })

    if (product.isPublic) return new Response('Unauthorized', { status: 401 })

    const bids = await db.bid.findMany(findOptions)

    return new Response(JSON.stringify({ product: product, bids: bids }))
  } catch (error) {
    return new Response(`Unexpected error: ${error}`, { status: 500 })
  }
}
