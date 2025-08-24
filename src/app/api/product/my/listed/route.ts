import { db } from '@/lib/db'
import { getAuthSession } from '@/lib/auth'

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
    ownerId: string
    isSold: false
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
    }

    let findOptions: FindOptions = {
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        images: true,
      },
      where: {
        ownerId: session.user.id,
        isSold: false,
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
