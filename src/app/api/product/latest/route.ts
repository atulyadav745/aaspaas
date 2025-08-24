import { db } from '@/lib/db'
import { getAuthSession } from '@/lib/auth'
import { IProductList } from '@/lib/types/products'

type FindOptions = {
  orderBy: {
    createdAt: 'asc' | 'desc'
  }
  include: {
    images: boolean
  }
  take?: number
  skip?: number
  where?: {
    AND: [{ isVerified: true }, { isSold: false }]
    NOT?: { owner: { id: string } }
  }
}

export async function GET(req: Request) {
  try {
    const session = await getAuthSession()
    const url = new URL(req.url)
    const count = url.searchParams.get('count')
    const page = url.searchParams.get('page')

    let findOptions: FindOptions = {
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        images: true,
      },
    }

    if (count) {
      findOptions.take = Number(count)
    } else if (page) {
      const itemsPerPage = 12 // Set this to the number of items you want per page
      findOptions.take = itemsPerPage
      findOptions.skip = (parseInt(page) - 1) * itemsPerPage
    }
    if (session?.user?.id) {
      findOptions.where = {
        AND: [{ isVerified: true }, { isSold: false }],
        NOT: { owner: { id: session.user.id } },
      }
    } else {
      findOptions.where = {
        AND: [{ isVerified: true }, { isSold: false }],
      }
    }
    const recentProducts: IProductList = await db.product.findMany(findOptions)

    return new Response(JSON.stringify(recentProducts))
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    return new Response('Could not fetch products', { status: 500 })
  }
}
