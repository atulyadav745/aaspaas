import { db } from '@/lib/db'

export async function POST(req: Request) {
  try {
    const { email } = await req.json()
    if (!email) return new Response('Email is required', { status: 422 })

    const existingEmail = await db.connection.findFirst({
      where: {
        email,
      },
    })

    if (existingEmail) {
      return new Response('Email already exists', { status: 409 })
    }

    const connect = await db.connection.create({
      data: {
        email,
      },
    })

    return new Response(
      JSON.stringify({
        message: 'Thanks for Connection',
        status: 200,
        email: connect.email,
      })
    )
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    return new Response('Could not fetch products', { status: 500 })
  }
}
