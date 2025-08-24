import axios from 'axios'
import { v4 as uuidv4 } from 'uuid'

const cloud_name = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
const cloudinary_api_key = process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY

if (!cloudinary_api_key || !cloud_name) {
  throw new Error('Cloudinary keys are not defined')
}
const upload_preset = 'AasPaas'

export type TImageInitial = {
  public_id: string
  url: string
}

function isOldImage(public_id: string) {
  // Regular expression to match the pattern "AasPaas/DD_MM_YYYY/"
  const regex = /AasPaas\/\d{2}_\d{2}_\d{4}\//
  return !regex.test(public_id)
}

export const DeleteImage = async (publicId: string) => {
  try {
    const { data } = await axios.post(
      '/api/product/generate-signature?type=delete',
      {
        publicId,
      }
    )
    try {
      const formData = new FormData()
      formData.append('public_id', publicId)
      formData.append('signature', data.signature)
      formData.append('api_key', cloudinary_api_key)
      formData.append('timestamp', data.timestamp)
      // formData.append('upload_preset', upload_preset)
      await axios.post(
        `https://api.cloudinary.com/v1_1/${cloud_name}/image/destroy`,
        formData
      )
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error)
      throw new Error('Could not delete image')
    }

    // Delete the image from the database
    if (isOldImage(publicId)) {
      await axios.delete('/api/product/image', {
        data: { publicId },
      })
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
    throw new Error('Could not generate signature')
  }
}

export const UploadImage = async (images: File[], id: string) => {
  return await Promise.all(
    images.map(async (image) => {
      const publicId = `/${id}/image-${uuidv4()}`
      const { data } = await axios.post(
        '/api/product/generate-signature?type=upload',
        {
          publicId,
        }
      )

      const formData = new FormData()
      formData.append('file', image as Blob)
      formData.append('public_id', publicId)
      formData.append('signature', data.signature)
      formData.append('api_key', cloudinary_api_key)
      formData.append('timestamp', data.timestamp)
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
