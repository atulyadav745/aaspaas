import { getAuthSession } from '@/lib/auth'
import { db } from '@/lib/db'
// import { redis } from '@/lib/redis'
// import { CachedProduct } from '@/types/redis'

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
    isVerified: true
    isSold: false
    category?: {
      contains: string
      mode: 'insensitive'
    }
    subCategory?: {
      contains: string
      mode: 'insensitive'
    }
    subSubCategory?: {
      contains: string
      mode: 'insensitive'
    }
    NOT?: { owner: { id: string } }
  }
}
const itemsPerPage = 12 // Set this to the number of items you want per page

export async function GET(req: Request) {
  try {
    const session = await getAuthSession()
    const url = new URL(req.url)
    const page = url.searchParams.get('page')
    const ID = url.searchParams.get('id')
    const category = url.searchParams.get('category')
    const subCategory = url.searchParams.get('subCategory')
    const subSubCategory = url.searchParams.get('subSubCategory')
    const productID = url.searchParams.get('productID')

    let findOptions: FindOptions = {
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        images: true,
      },
      take: itemsPerPage,
      skip: (parseInt(page || '1') - 1) * itemsPerPage,
    }

    if (session?.user?.id) {
      findOptions.where = {
        isVerified: true,
        isSold: false,
        NOT: { owner: { id: session.user.id } },
      }
    } else {
      findOptions.where = {
        isVerified: true,
        isSold: false,
      }
    }

    if (ID) {
      try {
        // const cachedProduct = (await redis.hgetall(
        //   `product:${ID}`
        // )) as CachedProduct

        // if (cachedProduct) {
        //   return new Response(JSON.stringify(cachedProduct))
        // }
        const product = await db.product.findUnique({
          where: {
            id: ID,
            isVerified: true,
          },
          include: {
            owner: true,
            images: true,
          },
        })

        if (!product) return new Response('Product not found', { status: 404 })

        let productResponse: typeof product | { owner: null } = product
        if (!product.isPublic) {
          productResponse = { ...product, owner: null }
        }
        const isOwner = session?.user?.id === product.ownerId
        const similarProducts = await db.product.findMany({
          where: {
            subCategory: product.subCategory,
            isVerified: true,
            isSold: false,
            id: {
              not: ID,
            },
          },
          include: {
            images: true,
          },
          take: 10,
        })

        // await redis.hset(`product:${ID}`, {
        //   product: productResponse,
        //   similarProducts,
        //   isOwner,
        // })
        // await redis.expire(`product:${ID}`, 3600) // Set TTL to 1 hour (3600 seconds)

        return new Response(
          JSON.stringify({
            product: productResponse,
            similarProducts,
            isOwner,
          })
        )
      } catch (error) {
        return new Response(`Error fetching product by ID: ${error}`, {
          status: 500,
        })
      }
    } else if (category) {
      try {
        findOptions.where = {
          isVerified: true,
          isSold: false,
          category: {
            contains: category,
            mode: 'insensitive',
          },
        }
        const products = await db.product.findMany(findOptions)
        return new Response(JSON.stringify(products))
      } catch (error) {
        return new Response(`Error fetching products by category: ${error}`, {
          status: 500,
        })
      }
    } else if (subCategory) {
      try {
        findOptions.where = {
          isVerified: true,
          isSold: false,
          subCategory: {
            contains: subCategory,
            mode: 'insensitive',
          },
        }
        const products = await db.product.findMany(findOptions)
        return new Response(JSON.stringify(products))
      } catch (error) {
        return new Response(
          `Error fetching products by subCategory: ${error}`,
          { status: 500 }
        )
      }
    } else if (subSubCategory) {
      try {
        findOptions.where = {
          isVerified: true,
          isSold: false,
          subSubCategory: {
            contains: subSubCategory,
            mode: 'insensitive',
          },
        }

        const products = await db.product.findMany(findOptions)
        return new Response(JSON.stringify(products))
      } catch (error) {
        return new Response(
          `Error fetching products by subSubCategory: ${error}`,
          { status: 500 }
        )
      }
    } else if (productID) {
      if (!session?.user) {
        return new Response('Unauthorized', { status: 401 })
      }
      try {
        const product = await db.product.findUnique({
          where: {
            id: productID,
          },
          include: {
            owner: true,
            images: true,
          },
        })

        if (!product) return new Response('Product not found', { status: 404 })
        if (product.ownerId !== session.user.id)
          return new Response('Unauthorized', { status: 401 })
        return new Response(JSON.stringify(product))
      } catch (error) {
        return new Response(`Error fetching product by ID: ${error}`, {
          status: 500,
        })
      }
    } else {
      return new Response('Invalid query', { status: 400 })
    }
  } catch (error) {
    return new Response(`Unexpected error: ${error}`, { status: 500 })
  }
}
