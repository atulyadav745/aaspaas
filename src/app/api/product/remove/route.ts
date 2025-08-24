import { getAuthSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { z } from 'zod'
import crypto from 'crypto'
import axios from 'axios'

const cloud_name = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
const cloudinary_api_key = process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY
const cloudinary_api_secret = process.env.CLOUDINARY_API_SECRET

type generateSignatureParams = {
  publicId: string
  cloudinary_api_secret: string
  timestamp: number
  type: string
}

function generateSignature({
  publicId,
  timestamp,
  cloudinary_api_secret,
  type,
}: generateSignatureParams) {
  if (type === 'upload') {
    return `public_id=${publicId}&timestamp=${timestamp}&upload_preset=AasPaas${cloudinary_api_secret}`
  } else {
    return `public_id=${publicId}&timestamp=${timestamp}${cloudinary_api_secret}`
  }
}

function generateSHA1(data: string): string {
  const hash = crypto.createHash('sha1')
  hash.update(data)
  return hash.digest('hex')
}

const DeleteImage = async (publicId: string) => {
  if (!cloud_name || !cloudinary_api_key || !cloudinary_api_secret) {
    return new Response('Cloudinary keys are not defined', { status: 500 })
  }

  const timestamp = Math.round(new Date().getTime() / 1000)

  const signature = generateSHA1(
    generateSignature({
      publicId,
      timestamp,
      cloudinary_api_secret,
      type: 'delete',
    })
  )
  try {
    const formData = new FormData()
    formData.append('public_id', publicId)
    formData.append('signature', signature)
    formData.append('api_key', cloudinary_api_key)
    formData.append('timestamp', timestamp.toString())
    await axios.post(
      `https://api.cloudinary.com/v1_1/${cloud_name}/image/destroy`,
      formData
    )
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    throw new Error('Could not delete image')
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getAuthSession()

    if (!session?.user) {
      return new Response('Unauthorized', { status: 401 })
    } else if (session?.user?.email != process.env.NEXT_PUBLIC_ADMIN_EMAIL) {
      return new Response('You are not Admin', { status: 403 })
    }

    const url = new URL(req.url)
    const productID = url.searchParams.get('productID')

    if (!productID) {
      return new Response('ProductID is required', { status: 422 })
    }

    // Fetch the existing product
    const existingProduct = await db.product.findUnique({
      where: { id: productID },
      include: { images: true },
    })

    if (!existingProduct)
      return new Response('Product not found', { status: 404 })

    for (let image of existingProduct.images) {
      try {
        await DeleteImage(image.public_id)
        await db.image.delete({ where: { id: image.id } })
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error)
      }
    }

    // Delete the product
    await db.product.delete({ where: { id: productID } })

    return new Response(
      JSON.stringify({
        message: 'Product removed successfully',
        status: 200,
      })
    )
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    if (error instanceof Error) {
      if (error.message === 'Failed to upload your images') {
        return new Response(error.message, { status: 503 })
      }
      if (error instanceof z.ZodError) {
        return new Response(error.message, { status: 422 })
      }
    }
    return new Response('Could not create product', { status: 500 })
  }
}
