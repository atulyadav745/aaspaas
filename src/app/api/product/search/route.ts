"use server";
import { db } from '@/lib/db'
import { getAuthSession } from '@/lib/auth'

type FindOptions = {
  orderBy: {
    _relevance: {
      fields: ['title', 'category', 'subCategory', 'subSubCategory']
      search: string
      sort: 'asc' | 'desc'
    }
  }
  include: {
    images: boolean
  }
  take?: number
  skip?: number
  where?: {
    isVerified: true
    isSold: false
    OR: Array<{
      [key: string]: {
        contains: string
        mode: 'insensitive'
      }
    }>
    NOT?: { owner: { id: string } }
  }
}

const itemsPerPage = 12 // Set this to the number of items you want per page

export async function GET(req: Request) {
  try {
    const session = await getAuthSession()
    const url = new URL(req.url)
    const searchQuery = url.searchParams.get('q')
    const page = url.searchParams.get('page')

    // Check if the search query is valid
    if (!searchQuery) {
      return new Response('Missing search query', { status: 400 })
    }
    // Perform the search in the database
    const fields = ['title', 'category', 'subCategory', 'subSubCategory']

    let findOptions: FindOptions = {
      include: {
        images: true,
      },
      orderBy: {
        _relevance: {
          fields: ['title', 'category', 'subCategory', 'subSubCategory'],
          search: searchQuery,
          sort: 'desc',
        },
      },
      take: itemsPerPage,
      skip: (parseInt(page || '1') - 1) * itemsPerPage,
    }

    if (session?.user.id) {
      findOptions.where = {
        isVerified: true,
        isSold: false,
        OR: fields.map((field) => ({
          [field]: {
            contains: searchQuery,
            mode: 'insensitive', // Case-insensitive search
          },
        })),
        NOT: { owner: { id: session.user.id } },
      }
    } else {
      findOptions.where = {
        isVerified: true,
        isSold: false,
        OR: fields.map((field) => ({
          [field]: {
            contains: searchQuery,
            mode: 'insensitive', // Case-insensitive search
          },
        })),
      }
    }

    const products = await db.product.findMany(findOptions)

    // Return the search results
    return new Response(JSON.stringify(products), { status: 200 })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    return new Response('Could not fetch products', { status: 500 })
  }
}
