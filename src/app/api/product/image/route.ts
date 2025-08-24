import { db } from '@/lib/db'
import { getAuthSession } from '@/lib/auth'

export async function DELETE(req: Request) {
  try {
    const session = await getAuthSession()
    if (!session?.user) {
      return new Response('Unauthorized', { status: 401 })
    }
    const { publicId } = await req.json()
    if (!publicId) {
      return new Response('PublicID is required', { status: 422 })
    }

    await db.image.delete({
      where: {
        public_id: publicId,
      },
    })

    return new Response(
      JSON.stringify({
        message: 'Image deleted successfully',
      }),
      { status: 200 }
    )
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    return new Response('Could not fetch products', { status: 500 })
  }
}
