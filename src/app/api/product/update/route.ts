import { getAuthSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { z } from 'zod'
import { validateCategories } from '@/lib/validateCategory'
import crypto from 'crypto'
import axios from 'axios'

const cloud_name = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
const cloudinary_api_key = process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY
const cloudinary_api_secret = process.env.CLOUDINARY_API_SECRET

const upload_preset = 'AasPaas'

function isNewImage(public_id: string) {
  // Regular expression to match the pattern "AasPaas/DD_MM_YYYY/"
  const regex = /AasPaas\/\d{2}_\d{2}_\d{4}\//
  return regex.test(public_id)
}

type TImageObject = {
  public_id: string
  url: string
}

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

const UploadImage = async (images: TImageObject[], id: string) => {
  if (!cloud_name || !cloudinary_api_key || !cloudinary_api_secret) {
    return new Response('Cloudinary keys are not defined', { status: 500 })
  }
  return await Promise.all(
    images.map(async (image, index) => {
      const timestamp = Math.round(new Date().getTime() / 1000)
      const publicID = id + index + '10'
      const signature = generateSHA1(
        generateSignature({
          publicId: publicID,
          timestamp,
          cloudinary_api_secret,
          type: 'upload',
        })
      )

      const formData = new FormData()
      formData.append('file', image.url)
      formData.append('public_id', publicID)
      formData.append('signature', signature)
      formData.append('api_key', cloudinary_api_key)
      formData.append('timestamp', timestamp.toString())
      formData.append('upload_preset', upload_preset)

      try {
        const res = await axios.post(
          `https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`,
          formData
        )
        return {
          public_id: res.data.public_id as string,
          url: res.data.url as string,
        }
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error)
        throw new Error('Failed to upload your images')
      }
    })
  )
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

export async function POST(req: Request) {
  try {
    const session = await getAuthSession()

    if (!session?.user) {
      return new Response('Unauthorized', { status: 401 })
    }

    const {
      title,
      description,
      price,
      category,
      subCategory,
      subSubCategory,
      images,
      isPublic,
      productID,
    } = await req.json()

    if (!validateCategories(category, subCategory, subSubCategory)) {
      return new Response('Invalid Category', {
        status: 400,
      })
    }

    if (
      !title ||
      !description ||
      !price ||
      !category ||
      !subCategory ||
      !subSubCategory ||
      isPublic == null ||
      !images ||
      !productID
    ) {
      return new Response('All fields are required', { status: 422 })
    }

    // Fetch the existing product
    const existingProduct = await db.product.findUnique({
      where: { id: productID },
    })

    if (!existingProduct)
      return new Response('Product not found', { status: 404 })

    // Prepare the update data object
    const updateData: any = {}

    // Check if the incoming data is different from the existing data
    if (existingProduct.title !== title) updateData.title = title
    if (existingProduct.description !== description)
      updateData.description = description
    if (existingProduct.price !== parseInt(price))
      updateData.price = parseInt(price)
    if (existingProduct.isPublic !== isPublic) updateData.isPublic = isPublic
    if (existingProduct.category !== category) updateData.category = category
    if (existingProduct.subCategory !== subCategory)
      updateData.subCategory = subCategory
    if (existingProduct.subSubCategory !== subSubCategory)
      updateData.subSubCategory = subSubCategory

    const filteredImages = images.filter((image: TImageObject) =>
      isNewImage(image.public_id)
    )

    let movedImages: TImageObject[] = []
    try {
      const publicID = `/${session.user.id}/${title.replace(
        /[^a-zA-Z0-9 ]/g,
        ''
      )}/image-`

      const uploadResult = await UploadImage(filteredImages, publicID)
      if (Array.isArray(uploadResult)) {
        movedImages = uploadResult
      } else {
        // eslint-disable-next-line no-console
        console.error('Failed to upload images:', uploadResult)
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error)
    }

    for (let image of filteredImages) {
      try {
        await DeleteImage(image.public_id)
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error)
      }
    }

    // If new images are provided, add them to the update data
    updateData.images = {
      create: movedImages.map((image) => ({
        public_id: image.public_id,
        url: image.url,
      })),
    }
    updateData.isVerified = false

    // Update the product
    const updatedProduct = await db.product.update({
      where: { id: productID },
      data: updateData,
    })

    // Return the updated product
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
