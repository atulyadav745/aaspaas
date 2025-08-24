import { getAuthSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { z } from 'zod'

export async function POST(req: Request) {
  try {
    const session = await getAuthSession()

    if (!session?.user) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { message, price, productId } = await req.json()
    if (!price || !productId) {
      return new Response('Invalid data', { status: 422 })
    }
    let newMessage = message
    if (!message) {
      newMessage = 'No Message'
    }

    const product = await db.product.findUnique({
      where: {
        isVerified: true,
        id: productId,
      },
      include: {
        images: true,
      },
    })

    if (!product) {
      return new Response('Product not found', { status: 404 })
    }

    // Check if the product owner is the same as the current user
    if (product.ownerId === session.user.id) {
      return new Response('Product owner cannot bid on their own product', {
        status: 405,
      })
    }
    const existingBid = await db.bid.findFirst({
      where: {
        productId: productId,
        bidderId: session.user.id,
      },
    })

    if (existingBid) {
      return new Response('You have already placed a bid', { status: 409 })
    }

    const bid = await db.bid.create({
      data: {
        message: newMessage,
        amount: price,
        bidder: {
          connect: {
            id: session.user.id,
          },
        },
        product: {
          connect: {
            id: productId,
          },
        },
      },
    })

    return new Response(JSON.stringify(bid), { status: 200 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new Response(error.message, { status: 422 })
    }
    // eslint-disable-next-line no-console
    console.log(error)
    return new Response('Could not create product', { status: 500 })
  }
}
