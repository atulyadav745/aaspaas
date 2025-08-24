"use server";
import { db } from '@/lib/db'
import { getAuthSession } from '@/lib/auth'

type FindOptions = {
  orderBy: {
    createdAt: 'asc' | 'desc'
  }
  include: {
    product: {
      include: {
        images: boolean
      }
    }
  }
  take?: number
  skip?: number
  where?: {
    bidderId: string
  }
}
const itemsPerPage = 4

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
        product: {
          include: {
            images: true,
          },
        },
      },
      where: {
        bidderId: session.user.id,
      },
      take: itemsPerPage,
      skip: (parseInt(page || '1') - 1) * itemsPerPage,
    }

    const bids = await db.bid.findMany(findOptions)

    return new Response(JSON.stringify(bids), { status: 200 })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    return new Response('Could not fetch products', { status: 500 })
  }
}
