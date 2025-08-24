import { db } from '@/lib/db'
import { getAuthSession } from '@/lib/auth'

type FindOptions = {
  where?: {
    AND: [{ isVerified: true }, { isSold: false }]
    NOT?: { owner: { id: string } }
  }
}

export async function GET() {
  try {
    const session = await getAuthSession()

    let findOptions: FindOptions = {}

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
    const recentProducts = await db.product.findManyRandom(10, {
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        createdAt: true,
        category: true,
        subCategory: true,
        subSubCategory: true,
        images: true,
        isSold: true,
        isVerified: true,
      },
      where: { ...findOptions.where },
    })

    return new Response(JSON.stringify(recentProducts))
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    return new Response('Could not fetch products', { status: 500 })
  }
}
