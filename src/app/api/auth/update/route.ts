import { getAuthSession } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const session = await getAuthSession()
    if (!session?.user?.id) {
      return new Response('Unauthorized', { status: 401 })
    }

    try {
      const user = await db.user.findUnique({
        where: {
          id: session.user.id,
        },
      })

      if (!user) return new Response('User not found', { status: 404 })

      // Check if the user was updated within the last week
      // const oneWeekAgo = new Date()
      // oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
      // if (new Date(user.updatedAt) > oneWeekAgo) {
      //   return new Response('User was updated less than a week ago', {
      //     status: 400,
      //   })
      // }

      return new Response(JSON.stringify(user))
    } catch (error) {
      return new Response(`Error fetching user by ID: ${error}`, {
        status: 500,
      })
    }
  } catch (error) {
    return new Response(`Unexpected error: ${error}`, { status: 500 })
  }
}

export async function PUT(req: Request) {
  const session = await getAuthSession()

  if (!session?.user) {
    return new Response('Unauthorized', { status: 401 })
  }

  const { phone, hostel, roomNumber, gender, branch, year } = await req.json()
  if (!phone || !hostel || !roomNumber || !gender || !branch || !year) {
    return new Response('All fields are required', { status: 422 })
  }

  try {
    // Fetch the existing user data
    const existingUser = await db.user.findUnique({
      where: { id: session.user.id },
    })

    if (!existingUser) {
      return new Response('User not found', { status: 404 })
    }

    // Check if the user was updated within the last week
    // const oneWeekAgo = new Date()
    // oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
    // if (new Date(existingUser.updatedAt) > oneWeekAgo) {
    //   return new Response('User was updated less than a week ago', {
    //     status: 400,
    //   })
    // }

    // Prepare the update data
    const updateData: any = {}

    // Check if the incoming data is different from the existing data
    if (existingUser.phone !== phone) updateData.phone = phone
    if (existingUser.hostel !== hostel) updateData.hostel = hostel
    if (existingUser.roomNumber !== roomNumber)
      updateData.roomNumber = roomNumber
    if (existingUser.gender !== gender) updateData.gender = gender
    if (existingUser.branch !== branch) updateData.branch = branch
    if (existingUser.year !== year) updateData.year = year

    // If no changes, return a response
    if (Object.keys(updateData).length === 0) {
      return new Response(
        JSON.stringify({
          message: 'No changes detected',
          status: 200,
          user: existingUser,
        })
      )
    }

    // Update the user
    const updatedUser = await db.user.update({
      where: { id: session.user.id },
      data: updateData,
    })

    // Return the updated user
    return new Response(
      JSON.stringify({
        message: 'User updated successfully',
        status: 200,
        user: updatedUser,
      })
    )
  } catch (error) {
    return new Response(`Error updating user: ${error}`, {
      status: 500,
    })
  }
}
