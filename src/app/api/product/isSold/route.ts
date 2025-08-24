import { db } from '@/lib/db'
import { getAuthSession } from '@/lib/auth'

export async function PUT(req: Request) {
  try {
    const session = await getAuthSession()
    if (!session?.user) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { productId, isSold } = await req.json()
    if (!productId || isSold === undefined || isSold === null) {
      return new Response('Product details are required', { status: 422 })
    }

    const product = await db.product.findUnique({
      where: { id: productId, isVerified: true },
    })

    if (!product) return new Response('Product not found', { status: 404 })

    if (product.ownerId !== session.user.id)
      return new Response('Unauthorized', { status: 401 })

    if (isSold && product.isSold && product.soldDate) {
      const soldDate = new Date(product.soldDate).getTime()
      const currentDate = new Date().getTime()
      const diffTime = Math.abs(currentDate - soldDate)
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      if (diffDays < 3) {
        return new Response('Cannot change status before 3 days', {
          status: 406,
        })
      }
    }

    const dataOptions = {
      isSold: !isSold,
      ...(!isSold ? { soldDate: new Date() } : { soldDate: null }),
    }

    const updatedProduct = await db.product.update({
      where: { id: productId },
      data: dataOptions,
    })

    return new Response(
      JSON.stringify({
        message: 'Product updated successfully',
        status: 200,
        product: updatedProduct,
      })
    )
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    return new Response('Could update the product', { status: 500 })
  }
}
