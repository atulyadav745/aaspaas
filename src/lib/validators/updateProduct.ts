import { z } from 'zod'
import { newProductValidator } from './newProduct'
const MAX_FILE_SIZE = 5000000
const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]

export const updateProductValidator = newProductValidator
  .omit({ images: true })
  .extend({
    images: z
      .any()
      .optional()
      // To not allow files other than images
      .refine(
        (files) =>
          files == null || ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type),
        {
          message: '.jpg, .jpeg, .png and .webp files are accepted.',
        }
      )
      // To not allow files larger than 5MB
      .refine((files) => files == null || files?.[0]?.size <= MAX_FILE_SIZE, {
        message: `Max file size is 5MB.`,
      }),
  })

export type updateProductFormData = z.infer<typeof updateProductValidator> & {
  [key: string]: any
}
