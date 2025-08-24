import { db } from '@/lib/db'
import { getAuthSession } from '@/lib/auth'
import { z } from 'zod'

export async function PUT(req: Request) {
  try {
    const session = await getAuthSession()

    if (!session?.user) {
      return new Response('Unauthorized', { status: 401 })
    }
    if (
      session?.user.phone != null ||
      session?.user.hostel != null ||
      session?.user.roomNumber != null ||
      session?.user.branch != null ||
      session?.user.year != null ||
      session?.user.gender != null
    ) {
      return new Response('Already Registered', { status: 409 })
    }

    const { phone, hostel, roomNumber, gender, branch, year } = await req.json()
    if (!phone || !hostel || !roomNumber || !gender || !branch || !year) {
      return new Response('All fields are required', { status: 422 })
    }
    const user = await db.user.update({
      where: { id: session.user.id },
      data: { phone, hostel, roomNumber, gender, branch, year },
    })

    if (!user) {
      return new Response('No User Found', { status: 404 })
    }

    return new Response(
      JSON.stringify({ message: 'User registered successfully', user }),
      { status: 200 }
    )
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    if (error instanceof z.ZodError) {
      return new Response(error.message, { status: 422 })
    }

    return new Response('Could not register the user', { status: 500 })
  }
}
